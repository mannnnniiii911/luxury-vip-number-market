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
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Add Number form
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
        fetch('/api/v1/admin/orders'),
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
  }, [invQuery, invStatus]);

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
      body: JSON.stringify({
        number: newNumber,
        price: Number(newPrice),
        badge: newBadge,
      }),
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
    return <div className="min-h-screen w-full bg-[#F6F4EE] p-8 font-bold text-sm">Checking admin session...</div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen w-full bg-[#080808] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-[#F6F4EE] border-2 border-[#06C3DF] w-full max-w-sm p-6 shadow-[6px_6px_0px_#FF4B0A] space-y-4"
        >
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF4B0A]">
              RESTRICTED ACCESS
            </span>
            <h1 className="font-display text-3xl text-[#080808] uppercase">ADMIN LOGIN</h1>
          </div>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Admin Username"
            className="w-full border-2 border-[#080808] bg-white px-3 py-2 text-sm font-bold"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin Password"
            className="w-full border-2 border-[#080808] bg-white px-3 py-2 text-sm font-bold"
          />

          {loginError && (
            <p className="text-xs font-extrabold text-[#FF4B0A]">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#06C3DF] border-2 border-[#080808] text-[#080808] font-display text-lg uppercase tracking-wider hover:bg-[#FF4B0A] hover:text-white transition-colors"
          >
            SIGN IN TO DASHBOARD
          </button>

          <Link href="/" className="block text-center text-xs font-bold underline text-[#080808]/70">
            ← Return to Storefront
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F6F4EE] text-[#080808]">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-[#080808] text-[#06C3DF] border-2 border-[#06C3DF] px-4 py-2 text-xs font-extrabold uppercase">
          {toast}
        </div>
      )}

      {/* Top Bar */}
      <header className="bg-[#080808] text-white border-b-2 border-[#080808] px-4 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl text-[#06C3DF] uppercase">VIP ADMIN</span>
          <span className="text-[10px] font-extrabold uppercase bg-[#FF4B0A] px-2 py-0.5">
            {username}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="px-3 py-1.5 bg-white text-[#080808] text-xs font-extrabold uppercase"
          >
            Storefront
          </Link>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 bg-[#FF4B0A] text-white text-xs font-extrabold uppercase"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Tabs */}
      <nav className="bg-white border-b-2 border-[#080808] px-4 lg:px-8 py-2.5 flex gap-2 overflow-x-auto no-scrollbar">
        {(['overview', 'inventory', 'orders', 'enquiries', 'audit'] as AdminTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 text-xs font-extrabold uppercase border-2 border-[#080808] whitespace-nowrap ${
              tab === t ? 'bg-[#06C3DF] text-[#080808]' : 'bg-[#F6F4EE] text-[#080808]'
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="max-w-7xl mx-auto p-4 lg:p-8 space-y-6">
        {tab === 'overview' && overview && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Total Inventory', val: overview.metrics.totalInventory },
                { label: 'Available', val: overview.metrics.availableCount },
                { label: 'Reserved', val: overview.metrics.reservedCount },
                { label: 'Sold', val: overview.metrics.soldCount },
                { label: 'Total Orders', val: overview.metrics.totalOrders },
                { label: 'Pending Enquiries', val: overview.metrics.pendingEnquiries },
                { label: 'Confirmed Revenue', val: formatINR(overview.metrics.confirmedRevenue) },
                {
                  label: 'Conversion Rate',
                  val: overview.metrics.conversionRate !== null ? `${overview.metrics.conversionRate}%` : 'N/A',
                },
              ].map((m) => (
                <div key={m.label} className="bg-white border-2 border-[#080808] p-4 shadow-[3px_3px_0px_#080808]">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#080808]/60">
                    {m.label}
                  </p>
                  <p className="font-display text-3xl text-[#080808] mt-1">{m.val}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-[#080808] p-4">
                <h3 className="font-display text-xl uppercase mb-3">Inventory by Price Range</h3>
                <div className="space-y-1.5 text-xs">
                  {overview.analytics.priceDistribution.map((p) => (
                    <div key={p.label} className="flex justify-between border-b border-[#080808]/10 pb-1">
                      <span className="font-bold">{p.label}</span>
                      <span className="font-extrabold text-[#FF4B0A]">{p.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-[#080808] p-4">
                <h3 className="font-display text-xl uppercase mb-3">Most Viewed Numbers</h3>
                {overview.analytics.mostViewed.length === 0 ? (
                  <p className="text-xs font-medium text-[#080808]/60">No view events recorded yet.</p>
                ) : (
                  <div className="space-y-1.5 text-xs">
                    {overview.analytics.mostViewed.map((v) => (
                      <div key={v.id} className="flex justify-between border-b border-[#080808]/10 pb-1">
                        <span className="font-bold tabular-nums">{v.number}</span>
                        <span className="font-extrabold text-[#06C3DF] bg-[#080808] px-2">{v.views} views</span>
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
            <form onSubmit={handleAddNumber} className="bg-white border-2 border-[#080808] p-4 flex flex-wrap gap-2 items-end">
              <div>
                <label className="block text-[10px] font-extrabold uppercase mb-1">New Number</label>
                <input
                  type="text"
                  required
                  value={newNumber}
                  onChange={(e) => setNewNumber(e.target.value)}
                  placeholder="98765 00001"
                  className="border-2 border-[#080808] px-3 py-1.5 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold uppercase mb-1">Price (INR)</label>
                <input
                  type="number"
                  required
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="15000"
                  className="border-2 border-[#080808] px-3 py-1.5 text-xs font-bold w-32"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold uppercase mb-1">Badge</label>
                <input
                  type="text"
                  value={newBadge}
                  onChange={(e) => setNewBadge(e.target.value)}
                  className="border-2 border-[#080808] px-3 py-1.5 text-xs font-bold w-28"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#FF4B0A] border-2 border-[#080808] text-white text-xs font-extrabold uppercase"
              >
                + Add Number
              </button>
              <button
                type="button"
                onClick={handleExportInventory}
                className="px-4 py-2 bg-[#06C3DF] border-2 border-[#080808] text-[#080808] text-xs font-extrabold uppercase ml-auto"
              >
                Export JSON
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={invQuery}
                onChange={(e) => setInvQuery(e.target.value)}
                placeholder="Search inventory..."
                className="border-2 border-[#080808] bg-white px-3 py-1.5 text-xs font-bold"
              />
              <select
                value={invStatus}
                onChange={(e) => setInvStatus(e.target.value)}
                className="border-2 border-[#080808] bg-white px-3 py-1.5 text-xs font-bold"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold">Sold</option>
              </select>
              <button
                onClick={loadAllData}
                className="px-3 py-1.5 bg-[#080808] text-white text-xs font-extrabold uppercase"
              >
                Refresh
              </button>
            </div>

            <div className="bg-white border-2 border-[#080808] overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#080808] text-[#06C3DF] uppercase">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Number</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#080808]/15">
                  {inventory.map((item) => (
                    <tr key={item.id}>
                      <td className="p-3 font-bold">#{item.id}</td>
                      <td className="p-3 font-extrabold tabular-nums">{item.number}</td>
                      <td className="p-3 font-bold">{formatINR(item.price)}</td>
                      <td className="p-3">
                        <select
                          value={item.status}
                          onChange={(e) => handleUpdateItem(item.id, { status: e.target.value })}
                          className="border border-[#080808] bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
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
                          className="px-2 py-1 bg-[#06C3DF] border border-[#080808] font-extrabold uppercase"
                        >
                          Edit Price
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="px-2 py-1 bg-[#FF4B0A] text-white border border-[#080808] font-extrabold uppercase"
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
          <div className="bg-white border-2 border-[#080808] overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#080808] text-[#06C3DF] uppercase">
                <tr>
                  <th className="p-3">Ref</th>
                  <th className="p-3">Number</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#080808]/15">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center font-bold text-[#080808]/60">
                      No orders recorded yet.
                    </td>
                  </tr>
                ) : (
                  orders.map((o) => (
                    <tr key={o.ref}>
                      <td className="p-3 font-extrabold">{o.ref}</td>
                      <td className="p-3 font-extrabold tabular-nums">{o.number}</td>
                      <td className="p-3">
                        {o.customerName} ({o.customerPhone})
                        {o.upiReference && <span className="block text-[10px] text-[#FF4B0A]">UTR: {o.upiReference}</span>}
                      </td>
                      <td className="p-3 font-bold">{formatINR(o.price)}</td>
                      <td className="p-3">
                        <button
                          onClick={() => handleOrderStage(o.ref, o.stage, !o.paymentVerified)}
                          className={`px-2 py-1 border border-[#080808] font-extrabold uppercase ${
                            o.paymentVerified ? 'bg-[#06C3DF]' : 'bg-[#F6F4EE]'
                          }`}
                        >
                          {o.paymentVerified ? 'Verified' : 'Verify'}
                        </button>
                      </td>
                      <td className="p-3">
                        <select
                          value={o.stage}
                          onChange={(e) => handleOrderStage(o.ref, e.target.value as OrderStage)}
                          className="border border-[#080808] bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
                        >
                          {ORDER_STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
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

        {tab === 'enquiries' && (
          <div className="bg-white border-2 border-[#080808] overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#080808] text-[#06C3DF] uppercase">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Number</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#080808]/15">
                {enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center font-bold text-[#080808]/60">
                      No enquiries recorded yet.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((eq) => (
                    <tr key={eq.id}>
                      <td className="p-3 font-extrabold">{eq.id}</td>
                      <td className="p-3 font-extrabold tabular-nums">{eq.number}</td>
                      <td className="p-3">
                        {eq.name} ({eq.phone})
                      </td>
                      <td className="p-3">
                        <select
                          value={eq.status}
                          onChange={(e) => handleEnquiryStatus(eq.id, e.target.value as EnquiryStatus)}
                          className="border border-[#080808] bg-[#F6F4EE] px-2 py-1 text-xs font-bold"
                        >
                          {(['New', 'Contacted', 'Interested', 'Converted', 'Closed'] as EnquiryStatus[]).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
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
          <div className="bg-white border-2 border-[#080808] p-4 space-y-2 text-xs">
            <h3 className="font-display text-xl uppercase mb-2">Recent Security &amp; Inventory Audit Log</h3>
            {overview.auditLogs.length === 0 ? (
              <p className="text-[#080808]/60 font-medium">No audit events recorded yet.</p>
            ) : (
              overview.auditLogs.map((log) => (
                <div key={log.id} className="bg-[#F6F4EE] border border-[#080808] p-2.5 flex flex-wrap justify-between gap-2">
                  <div>
                    <span className="font-extrabold text-[#FF4B0A] mr-2">{log.action}</span>
                    <span className="font-bold">{log.target}</span> — {log.details}
                  </div>
                  <span className="text-[#080808]/60 font-bold">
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
