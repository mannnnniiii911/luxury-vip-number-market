'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { VipNumber } from '@luxury-vip/shared-types';

// Layout
import { BrandHeader } from '@/components/layout/BrandHeader';
import { SideDrawer } from '@/components/layout/SideDrawer';
import { Toast } from '@/components/layout/Toast';

// Home sections
import { HeroBanner } from '@/components/home/HeroBanner';
import { PriceRangeFilter } from '@/components/home/PriceRangeFilter';
import { CategoryPills } from '@/components/home/CategoryPills';
import { NumerologyFinder } from '@/components/home/NumerologyFinder';
import { NumbersGrid } from '@/components/home/NumbersGrid';
import { LoadMoreButton } from '@/components/home/LoadMoreButton';
import { RecentlyViewed } from '@/components/home/RecentlyViewed';
import { CompareBar } from '@/components/home/CompareBar';
import { TrendingCollections } from '@/components/home/TrendingCollections';
import { HowItWorks } from '@/components/home/HowItWorks';
import { TrustCentre } from '@/components/home/TrustCentre';
import { TrustGuarantees } from '@/components/home/TrustGuarantees';
import { SocialProof } from '@/components/home/SocialProof';
import { ConciergeCTA } from '@/components/home/ConciergeCTA';
import { SiteFooter } from '@/components/home/SiteFooter';

// Modals
import { BuyModal } from '@/components/modals/BuyModal';
import { EnquireModal } from '@/components/modals/EnquireModal';
import { FilterModal } from '@/components/modals/FilterModal';
import { InfoModal } from '@/components/modals/InfoModal';
import { NumberDetailModal } from '@/components/modals/NumberDetailModal';
import { CompareModal } from '@/components/modals/CompareModal';

// API
import { fetchNumbers, matchNumerology, prefetchInventory, matchesPatternCategory } from '@/lib/api';
import { matchesPriceRange } from '@/lib/price-ranges';
import { matchesSmartSearch } from '@/lib/smart-search';
import { SearchMatchMode } from '@/types/marketplace';
import { maxRepeatCount } from '@/lib/utils';
import { openConciergeWhatsApp, openBuyNowWhatsApp, openEnquireWhatsApp } from '@/lib/whatsapp';
import initialCatalogData from '@/data/initial-catalog.json';

const PAGE_SIZE = 30;

type ActiveTab = 'catalog' | 'wishlist' | 'account' | 'concierge' | 'home' | 'vip';

export default function HomePage() {
  // ── State ──────────────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<ActiveTab>('catalog');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMatchMode>('contains');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortFilter, setSortFilter] = useState('default');

  const [allInventory, setAllInventory] = useState<VipNumber[] | null>(null);
  const [items, setItems] = useState<VipNumber[]>(initialCatalogData as VipNumber[]);
  const [totalCount, setTotalCount] = useState(1187);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const isFirstRender = useRef(true);

  // Wishlist
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  // Compare (up to 3) & Recently Viewed & Detail Modal
  const [compareList, setCompareList] = useState<VipNumber[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<VipNumber[]>([]);
  const [detailItem, setDetailItem] = useState<VipNumber | null>(null);

  // Modals
  const [enquireItem, setEnquireItem] = useState<VipNumber | null>(null);
  const [buyItem, setBuyItem] = useState<VipNumber | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<{ title: string; content: string } | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Numerology
  const [birthDay, setBirthDay] = useState(1);
  const [targetSum, setTargetSum] = useState('');
  const [matchCount, setMatchCount] = useState<number | null>(null);
  const [numerologyActive, setNumerologyActive] = useState(false);

  // ── Helpers ────────────────────────────────────────────────────────
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2800);
  }, []);

  // ── Load numbers from API / fallback ──────────────────────────────
  const loadNumbers = useCallback(
    async (pg: number, append: boolean) => {
      setLoading(true);
      try {
        const result = await fetchNumbers({
          category: selectedCategory,
          search: searchQuery,
          price: priceFilter,
          sort: sortFilter,
          page: pg,
          limit: PAGE_SIZE,
        });
        setTotalCount(result.meta.total);
        if (append) {
          setItems((prev) => [...prev, ...result.data]);
        } else {
          setItems(result.data);
        }
      } catch (err) {
        console.error('Failed to load numbers:', err);
        showToast('Error loading numbers. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [selectedCategory, searchQuery, priceFilter, sortFilter, showToast]
  );

  // ── Hydrate price filter from URL on mount ───────────────────────
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlPrice = new URLSearchParams(window.location.search).get('price');
      if (urlPrice && urlPrice !== 'all') {
        setPriceFilter(urlPrice);
      }
    }
  }, []);

  // ── Initial load & filter changes ─────────────────────────────────
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      prefetchInventory().then((inv) => {
        if (inv && inv.length > 0) {
          setAllInventory(inv);
        }
      });
      if (selectedCategory === 'All' && !searchQuery && priceFilter === 'all' && sortFilter === 'default') {
        return;
      }
    }
    if (allInventory && allInventory.length > 0) {
      setPage(1);
      return;
    }
    setPage(1);
    loadNumbers(1, false);
  }, [selectedCategory, searchQuery, priceFilter, sortFilter, allInventory]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Load more ────────────────────────────────────────────────────
  const handleLoadMore = useCallback(() => {
    const nextPage = page + 1;
    setPage(nextPage);
    if (!allInventory || allInventory.length === 0) {
      loadNumbers(nextPage, true);
    }
  }, [page, loadNumbers, allInventory]);

  // ── Wishlist & Recently Viewed persistence ────────────────────────
  useEffect(() => {
    try {
      const stored = localStorage.getItem('vip_wishlist');
      if (stored) {
        setWishlist(new Set(JSON.parse(stored)));
      }
      const recent = localStorage.getItem('vip_recently_viewed');
      if (recent) {
        setRecentlyViewed(JSON.parse(recent));
      }
    } catch {}
  }, []);

  const handleInspectNumber = useCallback((item: VipNumber) => {
    setDetailItem(item);
    fetch(`/api/v1/numbers/${item.id}/view`, { method: 'POST' }).catch(() => {});
    setRecentlyViewed((prev) => {
      const deduped = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 10);
      try {
        localStorage.setItem('vip_recently_viewed', JSON.stringify(deduped));
      } catch {}
      return deduped;
    });
  }, []);

  const handleClearRecent = useCallback(() => {
    setRecentlyViewed([]);
    try {
      localStorage.removeItem('vip_recently_viewed');
    } catch {}
  }, []);

  const handleToggleCompare = useCallback(
    (item: VipNumber) => {
      setCompareList((prev) => {
        if (prev.some((p) => p.id === item.id)) {
          return prev.filter((p) => p.id !== item.id);
        }
        if (prev.length >= 3) {
          showToast('You can compare up to 3 numbers at once.');
          return prev;
        }
        showToast(`Added ${item.number} to comparison`);
        return [...prev, item];
      });
    },
    [showToast]
  );

  const handleToggleWishlist = useCallback(
    (id: number) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast('Removed from wishlist');
        } else {
          next.add(id);
          showToast('Added to wishlist ❤️');
        }
        try {
          localStorage.setItem('vip_wishlist', JSON.stringify([...next]));
        } catch {}
        return next;
      });
    },
    [showToast]
  );

  // ── Numerology ────────────────────────────────────────────────────
  const handleApplyNumerology = useCallback(async () => {
    if (!targetSum) {
      setNumerologyActive(false);
      setMatchCount(null);
      return;
    }
    try {
      const result = await matchNumerology(birthDay, targetSum);
      setMatchCount(result.matchingCount);
      setNumerologyActive(true);
      showToast(`${result.matchingCount} lucky numbers matched!`);
    } catch {
      showToast('Numerology match failed. Try again.');
    }
  }, [birthDay, targetSum, showToast]);

  // ── Reset ─────────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setPriceFilter('all');
    setSortFilter('default');
    setNumerologyActive(false);
    setMatchCount(null);
    setTargetSum('');
    setPage(1);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('price');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  // ── Category select ───────────────────────────────────────────────
  const handleSelectCategory = useCallback((cat: string) => {
    setSelectedCategory(cat);
    setIsDrawerOpen(false);
    setActiveTab('catalog');
  }, []);

  // ── Tab change ────────────────────────────────────────────────────
  const handleTabChange = useCallback(
    (tab: string) => {
      if (tab === 'support' || tab === 'concierge') {
        openConciergeWhatsApp();
        return;
      }
      if (tab === 'home') {
        setActiveTab('catalog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (tab === 'vip' || tab === 'collection') {
        setActiveTab('catalog');
        const el = document.getElementById('catalog-heading');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (tab === 'account' || tab === 'wishlist') {
        setActiveTab('wishlist');
        if (wishlist.size === 0) {
          showToast('Wishlist is empty. Tap the heart icon on any number to save!');
        } else {
          showToast(`Showing ${wishlist.size} saved VIP numbers ❤️`);
        }
        return;
      }
      setActiveTab(tab as ActiveTab);
    },
    [wishlist, showToast]
  );

  // ── Direct Buy Now via WhatsApp ──────────────────────────────────
  const handleBuyNow = useCallback(
    (item: VipNumber) => {
      showToast(`Opening WhatsApp for ${item.number}...`);
      openBuyNowWhatsApp(item.number, item.badge || item.title, item.price);
    },
    [showToast]
  );

  // ── Direct Enquire via WhatsApp ──────────────────────────────────
  const handleEnquire = useCallback(
    (item: VipNumber) => {
      showToast(`Opening WhatsApp enquiry for ${item.number}...`);
      openEnquireWhatsApp(item.number, item.badge || item.title, item.price);
    },
    [showToast]
  );

  // ── Buy success (from modal) ─────────────────────────────────────
  const handleBuySuccess = useCallback(
    (item: VipNumber, carrier: string) => {
      setAllInventory((prev) =>
        prev ? prev.map((n) => (n.id === item.id ? { ...n, status: 'Reserved' } : n)) : prev
      );
      showToast(`Order reserved for ${item.number} on ${carrier}!`);
    },
    [showToast]
  );

  // ── Info modal ────────────────────────────────────────────────────
  const handleShowInfo = useCallback((title: string, content: string) => {
    setInfoModal({ title, content });
  }, []);

  // ── Filter apply ──────────────────────────────────────────────────
  const handleApplyFilters = useCallback(
    (cat: string, price: string, sort: string) => {
      setSelectedCategory(cat);
      setPriceFilter(price);
      setSortFilter(sort);
      setPage(1);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (price === 'all') url.searchParams.delete('price');
        else url.searchParams.set('price', price);
        window.history.replaceState({}, '', url.toString());
      }
    },
    []
  );

  // ── Enquire submit success ────────────────────────────────────────
  const handleEnquireSuccess = useCallback(
    (msg: string) => {
      showToast(msg);
    },
    [showToast]
  );

  // ── Instant client-side filtering & sorting via useMemo ───────────
  const instantFiltered = useMemo(() => {
    if (!allInventory || allInventory.length === 0) return null;

    const filtered = allInventory.filter((item) => {
      const matchCat = matchesPatternCategory(item, selectedCategory);
      const matchSearch = matchesSmartSearch(item, searchQuery, searchMode);
      const matchPrice = matchesPriceRange(item.price, priceFilter);
      return matchCat && matchSearch && matchPrice;
    });

    const sorted = [...filtered];
    if (sortFilter === 'repeat-first' || sortFilter === 'default') {
      sorted.sort((a, b) => {
        const pDiff = (a.price || 0) - (b.price || 0);
        if (pDiff !== 0) return pDiff;
        return maxRepeatCount(b.rawNumber) - maxRepeatCount(a.rawNumber);
      });
    } else if (sortFilter === 'price-asc' || sortFilter === 'price_asc') {
      sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortFilter === 'price-desc' || sortFilter === 'price_desc') {
      sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortFilter === 'repeating') {
      sorted.sort((a, b) => maxRepeatCount(b.rawNumber) - maxRepeatCount(a.rawNumber));
    } else if (sortFilter === 'sum') {
      sorted.sort((a, b) => (a.sum || 0) - (b.sum || 0));
    }
    return sorted;
  }, [allInventory, selectedCategory, searchQuery, searchMode, priceFilter, sortFilter]);

  const activeItems = useMemo(() => {
    if (instantFiltered) {
      return instantFiltered.slice(0, page * PAGE_SIZE);
    }
    return items;
  }, [instantFiltered, page, items]);

  const activeTotal = instantFiltered ? instantFiltered.length : totalCount;

  // ── Determine which items to show (wishlist tab filters) ──────────
  const isWishlistTab = activeTab === 'wishlist' || activeTab === 'account';
  const displayItems = useMemo(() => {
    if (isWishlistTab) {
      const source = instantFiltered || items;
      return source.filter((i) => wishlist.has(i.id));
    }
    return activeItems;
  }, [isWishlistTab, instantFiltered, items, activeItems, wishlist]);

  const displayTotal = isWishlistTab ? displayItems.length : activeTotal;

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0) +
    (sortFilter !== 'default' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  // ── Render ────────────────────────────────────────────────────────
  return (
    <>
      {/* App Shell */}
      <div
        id="app-shell"
        className="relative w-full max-w-[420px] min-h-screen bg-[#F6F4EE] flex flex-col overflow-x-hidden transition-all duration-300 desktop-mode"
      >
        {/* Fixed Header */}
        <BrandHeader
          onReset={handleReset}
          onOpenMenu={() => setIsDrawerOpen(true)}
          wishlistCount={wishlist.size}
          onOpenWishlist={() => handleTabChange('wishlist')}
        />

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto" id="main-content">
          {/* Hero / Search */}
          <HeroBanner
            searchQuery={searchQuery}
            searchMode={searchMode}
            activeFilterCount={activeFilterCount}
            onSearch={setSearchQuery}
            onSearchModeChange={setSearchMode}
            onOpenFilter={() => setFilterOpen(true)}
            onResetAll={handleReset}
          />

          {/* Price Range Filter */}
          <PriceRangeFilter
            selectedPrice={priceFilter}
            onSelectPrice={(range) => {
              setPriceFilter(range);
              setPage(1);
              if (typeof window !== 'undefined') {
                const url = new URL(window.location.href);
                if (range === 'all') url.searchParams.delete('price');
                else url.searchParams.set('price', range);
                window.history.replaceState({}, '', url.toString());
              }
            }}
          />

          {/* Category Pills */}
          <CategoryPills
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />

          {/* Numerology Finder */}
          <NumerologyFinder
            birthDay={birthDay}
            targetSum={targetSum}
            matchCount={matchCount ?? 0}
            onChangeBirthDay={setBirthDay}
            onChangeTargetSum={setTargetSum}
            onApply={handleApplyNumerology}
          />

          {/* Numbers Grid */}
          <NumbersGrid
            items={displayItems}
            totalCount={displayTotal}
            category={selectedCategory}
            wishlist={wishlist}
            compareIds={new Set(compareList.map((c) => c.id))}
            isWishlistView={isWishlistTab}
            onToggleWishlist={handleToggleWishlist}
            onToggleCompare={handleToggleCompare}
            onInspect={handleInspectNumber}
            onEnquire={handleEnquire}
            onBuy={(item) => setBuyItem(item)}
            onReset={handleReset}
            loading={loading}
          />

          {/* Load More */}
          {activeTab !== 'wishlist' && (
            <LoadMoreButton
              loaded={activeItems.length}
              total={activeTotal}
              onLoadMore={handleLoadMore}
            />
          )}

          {/* Recently Viewed */}
          <RecentlyViewed
            items={recentlyViewed}
            onSelect={handleInspectNumber}
            onClear={handleClearRecent}
          />

          {/* Discovery sections (catalog tab only) */}
          {activeTab === 'catalog' && (
            <>
              <TrendingCollections
                allNumbers={allInventory || items}
                onSelectCategory={handleSelectCategory}
              />
              <HowItWorks />
              <TrustGuarantees />
              <TrustCentre />
              <SocialProof />
              <ConciergeCTA />
            </>
          )}

          {/* Footer */}
          <SiteFooter onShowInfo={handleShowInfo} />
        </main>
      </div>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onResetCatalog={handleReset}
        onSelectCategory={handleSelectCategory}
        onOpenWishlist={() => {
          setIsDrawerOpen(false);
          handleTabChange('account');
        }}
        onShowInfo={handleShowInfo}
      />

      {/* Modals */}
      {enquireItem && (
        <EnquireModal
          item={enquireItem}
          onClose={() => setEnquireItem(null)}
          onSubmitSuccess={handleEnquireSuccess}
        />
      )}

      {buyItem && (
        <BuyModal
          item={buyItem}
          onClose={() => setBuyItem(null)}
          onSuccess={handleBuySuccess}
        />
      )}

      <FilterModal
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        category={selectedCategory}
        priceFilter={priceFilter}
        sortFilter={sortFilter}
        onApply={handleApplyFilters}
      />

      {infoModal && (
        <InfoModal
          isOpen={!!infoModal}
          title={infoModal.title}
          content={infoModal.content}
          onClose={() => setInfoModal(null)}
        />
      )}

      <NumberDetailModal
        item={detailItem}
        allNumbers={allInventory || items}
        isWishlisted={detailItem ? wishlist.has(detailItem.id) : false}
        isCompared={detailItem ? compareList.some((c) => c.id === detailItem.id) : false}
        onClose={() => setDetailItem(null)}
        onSelectSimilar={handleInspectNumber}
        onToggleWishlist={handleToggleWishlist}
        onToggleCompare={handleToggleCompare}
        onBuy={(item) => setBuyItem(item)}
        onToast={showToast}
      />

      <CompareModal
        isOpen={compareOpen}
        items={compareList}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareList((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setCompareList([])}
      />

      <CompareBar
        items={compareList}
        onOpenCompare={() => setCompareOpen(true)}
        onClear={() => setCompareList([])}
      />

      {/* Toast */}
      <Toast message={toastMessage} />
    </>
  );
}
