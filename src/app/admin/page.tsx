'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { VipNumber } from '@luxury-vip/shared-types';
import {
  AuditLogEntry,
  EnquiryRecord,
  EnquiryStatus,
  ORDER_STAGES,
  OrderRecord,
  OrderStage,
} from '@/types/marketplace';
import { formatINR } from '@/lib/utils';

type AdminTab = 'overview' | 'inventory' | 'orders' | 'enquiries' | 'audit';

interface OverviewResponse {
  metrics: {
    totalInventory: number;
    availableCount: number;
    reservedCount: number;
    soldCount: number;
    totalOrders: number;
    pendingEnquiries: number;
    totalEnquiries: number;
    confirmedRevenue: number;
    activeAlerts: number;
    conversionRate: number | null;
  };
  analytics: {
    priceDistribution: Array<{ label: string; count: number }>;
    mostViewed: Array<{ id: number; number: string; views: number }>;
  };
  auditLogs: AuditLogEntry[];
}

export default function AdminDashboardPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [inventory, setInventory] = useState<VipNumber[]>([]);
  const [invQuery, setInvQuery] = useState('');
  const [invStatus, setInvStatus] = useState('All');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const [newNumber, setNewNumber] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newBadge, setNewBadge] = useState('VIP');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const loadAllData = useCallback(async () => {
    try {
      const [ovRes, invRes, ordRes, enqRes] = await Promise.all([
        fetch('/api/v1/admin/overview'),
        fetch(`/api/v1/admin/inventory?q=${encodeURIComponent(invQuery)}&status=${encodeURIComponent(invStatus)}`),
        fetch(`/api/v1/admin/orders?stage=${encodeURIComponent(orderStatusFilter)}&q=${encodeURIComponent(orderSearch)}`),
        fetch('/api/v1/admin/enquiries'),
      ]);
      if (ovRes.ok) setOverview(await ovRes.json());
      if (invRes.ok) {
        const j = await invRes.json();
        setInventory(j.items || []);
      }
      if (ordRes.ok) {
        const j = await ordRes.json();
        setOrders(j.orders || []);
      }
      if (enqRes.ok) {
        const j = await enqRes.json();
        setEnquiries(j.enquiries || []);
      }
    } catch {
      notify('Error refreshing admin data.');
    }
  }, [invQuery, invStatus, orderStatusFilter, orderSearch]);

  useEffect(() => {
    fetch('/api/v1/admin/login')
      .then((res) => {
        setAuthenticated(res.ok);
        if (res.ok) loadAllData();
      })
      .catch(() => setAuthenticated(false));
  }, [loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch('/api/v1/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const j = await res.json();
      setLoginError(j.error || 'Authentication failed');
      return;
    }
    setPassword('');
    setAuthenticated(true);
    loadAllData();
  };

  const handleLogout = async () => {
    await fetch('/api/v1/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
    setOverview(null);
  };

  const handleAddNumber = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/v1/admin/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: newNumber, price: Number(newPrice), badge: newBadge }),
    });
    const j = await res.json();
    if (!res.ok) {
      notify(j.error || 'Failed to add number');
      return;
    }
    setNewNumber('');
    setNewPrice('');
    notify('Number added to inventory!');
    loadAllData();
  };

  const handleUpdateItem = async (id: number, updates: Partial<VipNumber>) => {
    const res = await fetch('/api/v1/admin/inventory', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...updates }),
    });
    if (res.ok) {
      notify('Inventory updated');
      loadAllData();
    }
  };

  const handleDeleteItem = async (id: number) => {
    const res = await fetch(`/api/v1/admin/inventory?id=${id}`, { method: 'DELETE' });
    const j = await res.json();
    if (!res.ok) {
      notify(j.error || 'Delete blocked');
      return;
    }
    notify('Item removed');
    loadAllData();
  };

  const handleOrderStage = async (ref: string, stage: OrderStage, paymentVerified?: boolean) => {
    const res = await fetch('/api/v1/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref, stage, paymentVerified }),
    });
    if (res.ok) {
      notify(`Order ${ref} updated`);
      loadAllData();
    }
  };

  const handleEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const res = await fetch('/api/v1/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      notify(`Enquiry ${id} -> ${status}`);
      loadAllData();
    }
  };

  const handleExportInventory = () => {
    const blob = new Blob([JSON.stringify(inventory, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vip-inventory-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (authenticated === null) {
    return <div className="min-h-screen w-full bg-[#F6F4EE] p-8 font-mono text-xs font-bold uppercase">Verifying session...</div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen w-full bg-[#080808] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-[#080808]/25 w-full max-w-sm p-6 shadow-editorial-lg space-y-4"
        >
          <div className="border-b border-[#080808]/10 pb-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF4B0A]">
              RESTRICTED CONSOLE
            </span>
            <h1 className="font-display text-3xl text-[#080808] uppercase mt-0.5">VIP ADMIN LOGIN</h1>
          </div>

          <div className="space-y-2.5">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Admin Username"
              className="w-full border border-[#080808]/20 bg-[#F6F4EE] px-3 py-2.5 text-xs font-bold focus:border-[#06C3DF] focus:bg-white focus:ring-0"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              className="w-full border border-[#080808]/20 bg-[#F6F4EE] px-3 py-2.5 text-xs font-bold focus:border-[#06C3DF] focus:bg-white focus:ring-0"
            />
          </div>

          {loginError && (
            <p className="font-mono text-[11px] font-bold text-[#FF4B0A]">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 bg-[#080808] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#06C3DF] hover:text-[#080808] transition-colors"
          >
            Sign In →
          </button>

          <Link href="/" className="block text-center font-mono text-[11px] underline text-[#080808]/60 hover:text-[#080808]">
            ← Return to Storefront
          </Link>
        </form>
      </div>
    );
  }

  const maxDistCount = overview
    ? Math.max(1, ...overview.analytics.priceDistribution.map((d) => d.count))
    : 1;

  return (
    <div className="min-h-screen w-full bg-[#F6F4EE] text-[#080808] flex flex-col lg:flex-row">
      {toast && (
        <div className="animate-modal-enter fixed top-4 right-4 z-50 bg-[#080808] text-white border border-[#06C3DF] px-4 py-2 font-mono text-[11px] font-bold uppercase shadow-editorial">
          {toast}
        </div>
      )}

      {/* SaaS Sidebar */}
      <aside className="lg:w-60 bg-[#080808] text-white flex-shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#080808]">
        <div>
          <div className="p-4 border-b border-white/15 flex items-center justify-between">
            <div>
              <span className="font-display text-xl text-[#06C3DF] uppercase tracking-wider block leading-none">
                VIP ADMIN
              </span>
              <span className="font-mono text-[9px] text-white/55 uppercase tracking-widest">
                OPS CONSOLE // {username}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="lg:hidden px-2.5 py-1 bg-[#FF4B0A] text-white text-[10px] font-bold uppercase"
            >
              Logout
            </button>
          </div>

          <nav className="p-2 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {([
              { id: 'overview', label: 'Overview & Analytics' },
              { id: 'inventory', label: 'Inventory' },
              { id: 'orders', label: 'Orders' },
              { id: 'enquiries', label: 'Enquiries' },
              { id: 'audit', label: 'Audit Logs' },
            ] as Array<{ id: AdminTab; label: string }>).map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`text-left px-3 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  tab === item.id
                    ? 'bg-[#06C3DF] text-[#080808]'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/15 space-y-2">
          <Link
            href="/"
            className="block w-full text-center py-2 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            ← View Storefront
          </Link>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-[#FF4B0A] hover:bg-white hover:text-[#080808] text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-4 lg:p-8 space-y-6 overflow-x-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#080808]/10">
          <h1 className="font-display text-3xl text-[#080808] uppercase leading-none">
            {tab === 'overview' && 'DASHBOARD OVERVIEW'}
            {tab === 'inventory' && 'INVENTORY MANAGEMENT'}
            {tab === 'orders' && 'ORDER PIPELINE'}
            {tab === 'enquiries' && 'ENQUIRY CRM'}
            {tab === 'audit' && 'SECURITY AUDIT LOGS'}
          </h1>
          <button
            onClick={loadAllData}
            className="font-mono px-3 py-1.5 bg-white border border-[#080808]/20 text-[11px] font-bold uppercase hover:border-[#06C3DF]"
          >
            ↻ Refresh Data
          </button>
        </div>

        {tab === 'overview' && overview && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Inventory', val: overview.metrics.totalInventory, accent: false },
                { label: 'Available', val: overview.metrics.availableCount, accent: true },
                { label: 'Reserved', val: overview.metrics.reservedCount, accent: false },
                { label: 'Sold', val: overview.metrics.soldCount, accent: false },
                { label: 'Total Orders', val: overview.metrics.totalOrders, accent: false },
                { label: 'Pending Enquiries', val: overview.metrics.pendingEnquiries, accent: false },
                { label: 'Confirmed Revenue', val: formatINR(overview.metrics.confirmedRevenue), accent: true },
                {
                  label: 'Conversion Rate',
                  val: overview.metrics.conversionRate !== null ? `${overview.metrics.conversionRate}%` : 'Insufficient data',
                  accent: false,
                },
              ].map((m) => (
                <div key={m.label} className="bg-white border border-[#080808]/15 p-4 shadow-editorial-sm">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#080808]/55">
                    {m.label}
                  </p>
                  <p className={`font-display text-2xl sm:text-3xl mt-1 ${m.accent ? 'text-[#FF4B0A]' : 'text-[#080808]'}`}>
                    {m.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Bar Visualization */}
              <div className="bg-white border border-[#080808]/15 p-5 shadow-editorial-sm">
                <h3 className="font-display text-xl uppercase mb-4">Inventory Price Distribution</h3>
                <div className="space-y-2.5 text-xs">
                  {overview.analytics.priceDistribution.map((p) => (
                    <div key={p.label} className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="font-semibold text-[#080808]">{p.label}</span>
                        <span className="font-bold text-[#080808]">{p.count}</span>
                      </div>
                      <div className="w-full h-2 bg-[#F6F4EE]">
                        <div
                          className="h-2 bg-[#06C3DF]"
                          style={{ width: `${Math.round((p.count / maxDistCount) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Most Viewed */}
              <div className="bg-white border border-[#080808]/15 p-5 shadow-editorial-sm">
                <h3 className="font-display text-xl uppercase mb-4">Most Viewed Numbers</h3>
                {overview.analytics.mostViewed.length === 0 ? (
                  <p className="text-xs text-[#080808]/55 py-6 text-center bg-[#F6F4EE]">
                    No view events recorded yet. Views increment when users open Quick View.
                  </p>
                ) : (
                  <div className="divide-y divide-[#080808]/10 text-xs">
                    {overview.analytics.mostViewed.map((v) => (
                      <div key={v.id} className="py-2.5 flex justify-between items-center">
                        <span className="font-bold font-mono tabular-nums">{v.number}</span>
                        <span className="font-mono text-[11px] font-bold bg-[#080808] text-[#06C3DF] px-2 py-0.5">
                          {v.views} views
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {tab === 'inventory' && (
          <div className="space-y-4">
            <form onSubmit={handleAddNumber} className="bg-white border border-[#080808]/15 p-4 flex flex-wrap gap-3 items-end shadow-editorial-sm">
              <div>
                <label className="font-mono block text-[10px] font-bold uppercase mb-1 text-[#080808]/70">Number</label>
                <input
                  type="text"
                  required
                  value={newNumber}
                  onChange={(e) => setNewNumber(e.target.value)}
                  placeholder="98765 00001"
                  className="border border-[#080808]/20 bg-[#F6F4EE] px-3 py-1.5 font-mono text-xs font-bold"
                />
              </div>
              <div>
                <label className="font-mono block text-[10px] font-bold uppercase mb-1 text-[#080808]/70">Price (INR)</label>
                <input
                  type="number"
                  required
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="15000"
                  className="border border-[#080808]/20 bg-[#F6F4EE] px-3 py-1.5 font-mono text-xs font-bold w-32"
                />
              </div>
              <div>
                <label className="font-mono block text-[10px] font-bold uppercase mb-1 text-[#080808]/70">Badge</label>
                <input
                  type="text"
                  value={newBadge}
                  onChange={(e) => setNewBadge(e.target.value)}
                  className="border border-[#080808]/20 bg-[#F6F4EE] px-3 py-1.5 text-xs font-bold w-28"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#080808] text-white text-xs font-bold uppercase hover:bg-[#FF4B0A] transition-colors"
              >
                + Add Number
              </button>
              <button
                type="button"
                onClick={handleExportInventory}
                className="px-4 py-2 bg-[#06C3DF] text-[#080808] border border-[#080808] text-xs font-bold uppercase ml-auto"
              >
                Export JSON
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={invQuery}
                onChange={(e) => setInvQuery(e.target.value)}
                placeholder="Search digits or badge..."
                className="border border-[#080808]/20 bg-white px-3 py-1.5 font-mono text-xs font-semibold"
              />
              <select
                value={invStatus}
                onChange={(e) => setInvStatus(e.target.value)}
                className="border border-[#080808]/20 bg-white px-3 py-1.5 text-xs font-bold"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold">Sold</option>
              </select>
            </div>

            <div className="bg-white border border-[#080808]/15 overflow-x-auto shadow-editorial-sm">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#080808] text-white font-mono text-[10px] uppercase">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Number</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#080808]/10">
                  {inventory.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F6F4EE]/60">
                      <td className="p-3 font-mono text-[#080808]/60">#{item.id}</td>
                      <td className="p-3 font-mono font-bold tabular-nums">{item.number}</td>
                      <td className="p-3 font-mono font-bold">{formatINR(item.price)}</td>
                      <td className="p-3">
                        <select
                          value={item.status}
                          onChange={(e) => handleUpdateItem(item.id, { status: e.target.value })}
                          className="border border-[#080808]/20 bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
                        >
                          <option value="Available">Available</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </td>
                      <td className="p-3 flex gap-2">
                        <button
                          onClick={() => {
                            const next = window.prompt('New price (INR):', String(item.price));
                            if (next && Number(next) > 0) {
                              handleUpdateItem(item.id, { price: Number(next) });
                            }
                          }}
                          className="px-2.5 py-1 bg-[#06C3DF] text-[#080808] font-bold uppercase text-[10px]"
                        >
                          Edit Price
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="px-2.5 py-1 bg-[#FF4B0A] text-white font-bold uppercase text-[10px]"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order ref, phone, number..."
                className="border border-[#080808]/20 bg-white px-3 py-1.5 text-xs font-semibold"
              />
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="border border-[#080808]/20 bg-white px-3 py-1.5 text-xs font-bold"
              >
                <option value="All">All Stages</option>
                {ORDER_STAGES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-[#080808]/15 overflow-x-auto shadow-editorial-sm">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#080808] text-white font-mono text-[10px] uppercase">
                  <tr>
                    <th className="p-3">Ref</th>
                    <th className="p-3">Number</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#080808]/10">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center font-medium text-[#080808]/55">
                        No matching orders found.
                      </td>
                    </tr>
                  ) : (
                    orders.map((o) => (
                      <tr key={o.ref} className="hover:bg-[#F6F4EE]/60">
                        <td className="p-3 font-mono font-bold">{o.ref}</td>
                        <td className="p-3 font-mono font-bold tabular-nums">{o.number}</td>
                        <td className="p-3">
                          {o.customerName} ({o.customerPhone})
                          {o.upiReference && <span className="font-mono block text-[10px] text-[#FF4B0A]">UTR: {o.upiReference}</span>}
                        </td>
                        <td className="p-3 font-mono font-bold">{formatINR(o.price)}</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleOrderStage(o.ref, o.stage, !o.paymentVerified)}
                            className={`px-2.5 py-1 text-[10px] font-bold uppercase border border-[#080808]/20 ${
                              o.paymentVerified ? 'bg-[#06C3DF] text-[#080808]' : 'bg-[#F6F4EE] text-[#080808]'
                            }`}
                          >
                            {o.paymentVerified ? 'Verified ✓' : 'Mark Verified'}
                          </button>
                        </td>
                        <td className="p-3">
                          <select
                            value={o.stage}
                            onChange={(e) => handleOrderStage(o.ref, e.target.value as OrderStage)}
                            className="border border-[#080808]/20 bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
                          >
                            {ORDER_STAGES.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="bg-white border border-[#080808]/15 overflow-x-auto shadow-editorial-sm">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#080808] text-white font-mono text-[10px] uppercase">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Number</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#080808]/10">
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center font-medium text-[#080808]/55">
                      No enquiries recorded yet.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((eq) => (
                    <tr key={eq.id} className="hover:bg-[#F6F4EE]/60">
                      <td className="p-3 font-mono font-bold">{eq.id}</td>
                      <td className="p-3 font-mono font-bold tabular-nums">{eq.number}</td>
                      <td className="p-3">{eq.name} ({eq.phone})</td>
                      <td className="p-3">
                        <select
                          value={eq.status}
                          onChange={(e) => handleEnquiryStatus(eq.id, e.target.value as EnquiryStatus)}
                          className="border border-[#080808]/20 bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
                        >
                          {(['New', 'Contacted', 'Interested', 'Converted', 'Closed'] as EnquiryStatus[]).map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'audit' && overview && (
          <div className="bg-white border border-[#080808]/15 p-4 space-y-2 text-xs shadow-editorial-sm">
            {overview.auditLogs.length === 0 ? (
              <p className="text-[#080808]/55 py-6 text-center bg-[#F6F4EE]">No audit events recorded yet.</p>
            ) : (
              overview.auditLogs.map((log) => (
                <div key={log.id} className="bg-[#F6F4EE] border border-[#080808]/10 p-3 flex flex-wrap justify-between gap-2">
                  <div>
                    <span className="font-mono font-bold text-[#FF4B0A] mr-2">{log.action}</span>
                    <span className="font-mono font-bold">{log.target}</span> — {log.details}
                  </div>
                  <span className="font-mono text-[10px] text-[#080808]/60 font-bold">
                    {log.actor} • {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
