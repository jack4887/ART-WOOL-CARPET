import React, { useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  Package,
  AlertTriangle,
  Users,
  FileText,
  TrendingUp,
  Warehouse as WarehouseIcon,
  Layers,
  ArrowUpRight,
  Database,
  Bell,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Trash2,
  Clock,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    warehouses,
    customers,
    orders,
    quotations,
    auditLogs,
    setActiveAdminTab,
    notifications,
    markNotificationAsRead,
    clearAllNotifications,
    sentMessagesLog,
    sendMockNotification
  } = useAdmin();
  const { formatPrice, setIsMySqlModalOpen } = useStore();

  const [activeNotifTab, setActiveNotifTab] = useState<'alerts' | 'messages'>('alerts');
  const [selectedLogOrder, setSelectedLogOrder] = useState<string>(orders[0]?.id || '');
  const [testChannel, setTestChannel] = useState<'Email' | 'SMS' | 'Both'>('Both');
  const [salesPeriod, setSalesPeriod] = useState<'monthly' | 'weekly'>('monthly');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const totalSalesAED = orders.reduce((acc, o) => acc + o.totalAED, 0);

  const handleSendTestMessage = () => {
    const order = orders.find((o) => o.id === selectedLogOrder);
    if (!order) return;

    const channels: ('Email' | 'SMS')[] =
      testChannel === 'Both' ? ['Email', 'SMS'] : [testChannel];

    sendMockNotification(order, order.orderStatus, channels);
    alert(`Mock ${channels.join(' & ')} dispatched successfully to ${order.customerName}!`);
  };
  const totalOrdersCount = orders.length;
  const pendingQuotesCount = quotations.filter((q) => q.status === 'Pending Review').length;
  const lowStockCount = products.filter((p) => p.totalStock <= 15).length;

  const weeklySalesData = [
    { label: 'Mon', sales: 12500, orders: 4 },
    { label: 'Tue', sales: 18200, orders: 7 },
    { label: 'Wed', sales: 15400, orders: 5 },
    { label: 'Thu', sales: 22800, orders: 9 },
    { label: 'Fri', sales: 31000, orders: 12 },
    { label: 'Sat', sales: 28500, orders: 11 },
    { label: 'Sun', sales: 24100, orders: 8 }
  ];

  const monthlySalesData = [
    { label: 'Jan', sales: 98000, orders: 32 },
    { label: 'Feb', sales: 112000, orders: 38 },
    { label: 'Mar', sales: 125000, orders: 42 },
    { label: 'Apr', sales: 140000, orders: 49 },
    { label: 'May', sales: 158000, orders: 55 },
    { label: 'Jun', sales: 172000, orders: 61 },
    { label: 'Jul', sales: 165000, orders: 58 },
    { label: 'Aug', sales: 189000, orders: 68 }
  ];

  // Dynamic Top Selling Categories computed from Store/Orders
  const categorySalesMap: Record<string, number> = {};
  orders.forEach((ord) => {
    ord.items.forEach((item) => {
      const cat = item.product?.category || 'Persian Carpets';
      categorySalesMap[cat] = (categorySalesMap[cat] || 0) + item.unitPrice * item.quantity;
    });
  });

  const categoryColors: Record<string, string> = {
    'Persian Carpets': '#d97706',
    'Turkish Carpets': '#f59e0b',
    'Wool Carpets': '#b45309',
    'Modern Carpets': '#78350f',
    'Kilim & Flatweave': '#0284c7'
  };

  const totalCatSales = Object.values(categorySalesMap).reduce((a, b) => a + b, 0) || 1;
  const topCategories = Object.keys(categorySalesMap).length > 0
    ? Object.entries(categorySalesMap).map(([name, val]) => ({
        name,
        value: Math.round((val / totalCatSales) * 100),
        color: categoryColors[name] || '#d97706'
      }))
    : [
        { name: 'Persian Carpets', value: 42, color: '#d97706' },
        { name: 'Turkish Carpets', value: 28, color: '#f59e0b' },
        { name: 'Wool Carpets', value: 18, color: '#b45309' },
        { name: 'Modern Carpets', value: 12, color: '#78350f' }
      ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER BAR */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="font-serif text-2xl font-bold text-stone-900">
            Art Wool Business Management ERP
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Real-time sales monitoring, multi-warehouse stock, B2B quotes & order dispatching
          </p>
        </div>
      </div>

      {/* 4 TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Total Revenue</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-stone-900">{formatPrice(totalSalesAED)}</h3>
            <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> +14.2% vs last week
            </p>
          </div>
        </div>

        <div
          onClick={() => setActiveAdminTab('orders')}
          className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-3 cursor-pointer hover:border-amber-400 transition-colors"
        >
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Total Orders</span>
            <div className="p-2.5 bg-amber-50 text-amber-700 rounded-2xl border border-amber-100">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-stone-900">{totalOrdersCount} Active Orders</h3>
            <p className="text-[11px] text-stone-500 mt-1">Dispaching from Dubai & Abu Dhabi</p>
          </div>
        </div>

        <div
          onClick={() => setActiveAdminTab('quotations')}
          className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-3 cursor-pointer hover:border-amber-400 transition-colors"
        >
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Pending B2B Quotes</span>
            <div className="p-2.5 bg-sky-50 text-sky-600 rounded-2xl border border-sky-100">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-stone-900">{pendingQuotesCount} RFQ Requests</h3>
            <p className="text-[11px] text-sky-700 font-semibold mt-1">Villa & Hotel custom looms</p>
          </div>
        </div>

        <div
          onClick={() => setActiveAdminTab('inventory')}
          className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-3 cursor-pointer hover:border-rose-400 transition-colors"
        >
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Low Stock Warning</span>
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-stone-900">{lowStockCount} Products Low</h3>
            <p className="text-[11px] text-rose-600 font-semibold mt-1">Requires warehouse restocking</p>
          </div>
        </div>

      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales Trend Chart (Monthly Sales & Weekly Revenue) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h3 className="font-serif font-bold text-stone-900 text-base">
                {salesPeriod === 'monthly' ? 'Monthly Sales Growth & Revenue' : 'Weekly Sales & Order Volume'}
              </h3>
              <p className="text-xs text-stone-500">Sales breakdown across showroom & online storefront</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-stone-100 p-1 rounded-xl flex gap-1 border border-stone-200 text-xs">
                <button
                  type="button"
                  onClick={() => setSalesPeriod('monthly')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    salesPeriod === 'monthly'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Monthly Sales
                </button>
                <button
                  type="button"
                  onClick={() => setSalesPeriod('weekly')}
                  className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    salesPeriod === 'weekly'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Weekly Trend
                </button>
              </div>

              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                {salesPeriod === 'monthly' ? 'YTD Sales: AED 1,067,000' : 'Weekly Total: AED 152,900'}
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {salesPeriod === 'monthly' ? (
                <BarChart data={monthlySalesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="label" stroke="#a8a29e" fontSize={12} tickLine={false} />
                  <YAxis stroke="#a8a29e" fontSize={12} tickLine={false} tickFormatter={(val) => `${val / 1000}k`} />
                  <Tooltip formatter={(value: any) => [`AED ${Number(value).toLocaleString()}`, 'Monthly Revenue']} />
                  <Bar dataKey="sales" fill="#d97706" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <AreaChart data={weeklySalesData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d97706" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="label" stroke="#a8a29e" fontSize={12} tickLine={false} />
                  <YAxis stroke="#a8a29e" fontSize={12} tickLine={false} />
                  <Tooltip formatter={(value: any) => [`AED ${Number(value).toLocaleString()}`, 'Weekly Revenue']} />
                  <Area type="monotone" dataKey="sales" stroke="#d97706" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Categories Donut Chart */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-base">Top Selling Categories</h3>
            <p className="text-xs text-stone-500">Live percentage revenue contribution</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {topCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: any) => [`${val}%`, 'Sales Share']} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {topCategories.map((cat) => (
              <div key={cat.name} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-stone-700 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-stone-900">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RECENT ORDERS TABLE */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-base">Recent Customer Orders</h3>
            <p className="text-xs text-stone-500">Live order status and fulfillment</p>
          </div>
          <button
            onClick={() => setActiveAdminTab('orders')}
            className="text-xs text-amber-800 font-bold hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-y border-stone-200 text-stone-500 uppercase tracking-wider">
                <th className="p-3">Order #</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Delivery Method</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Status</th>
                <th className="p-3">Total AED</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.id} className="hover:bg-stone-50/80">
                  <td className="p-3 font-mono font-bold text-stone-900">{ord.orderNumber}</td>
                  <td className="p-3 font-medium text-stone-800">{ord.customerName}</td>
                  <td className="p-3 text-stone-600">{ord.deliveryMethod}</td>
                  <td className="p-3 font-semibold text-stone-700">{ord.paymentMethod}</td>
                  <td className="p-3">
                    <span className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-bold text-[10px]">
                      {ord.orderStatus}
                    </span>
                  </td>
                  <td className="p-3 font-bold text-stone-900">{formatPrice(ord.totalAED)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NOTIFICATION CENTER & MOCK EMAIL / SMS MESSAGING HUB */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-stone-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-amber-500/10 text-amber-800 rounded-2xl border border-amber-200">
              <Bell className="w-5 h-5 text-amber-700" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
                <span>Notification Center & Customer Messaging System</span>
                {unreadCount > 0 && (
                  <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                    {unreadCount} new alerts
                  </span>
                )}
              </h3>
              <p className="text-xs text-stone-500">Real-time order alerts, status change triggers & mock Email/SMS logs</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveNotifTab('alerts')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-colors ${
                activeNotifTab === 'alerts'
                  ? 'bg-amber-800 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              System Alerts ({notifications.length})
            </button>
            <button
              onClick={() => setActiveNotifTab('messages')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-colors ${
                activeNotifTab === 'messages'
                  ? 'bg-amber-800 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Mock Email/SMS Dispatch Logs ({sentMessagesLog.length})
            </button>
          </div>
        </div>

        {/* TAB 1: SYSTEM ALERTS */}
        {activeNotifTab === 'alerts' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-stone-500 font-medium">Recent Order Status & Catalog Activity Alerts</span>
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-stone-400 hover:text-rose-600 text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear All
                </button>
              )}
            </div>

            <div className="space-y-2">
              {notifications.length === 0 ? (
                <p className="text-xs text-stone-400 italic py-6 text-center">No active notifications in center.</p>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      notif.read
                        ? 'bg-stone-50/50 border-stone-200/80 opacity-75'
                        : 'bg-amber-50/60 border-amber-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-xl mt-0.5 ${notif.read ? 'bg-stone-200 text-stone-600' : 'bg-amber-600 text-white'}`}>
                        {notif.type === 'order' ? (
                          <ShoppingBag className="w-4 h-4" />
                        ) : notif.type === 'inventory' ? (
                          <Package className="w-4 h-4" />
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-stone-900 text-xs">{notif.title}</h4>
                          {notif.channelSent && (
                            <span className="bg-stone-200 text-stone-700 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                              Dispatched via {notif.channelSent.join(' & ')}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">{notif.message}</p>
                        <span className="text-[10px] text-stone-400 font-mono mt-1 block">
                          {new Date(notif.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-amber-600 shrink-0 mt-2" title="Unread" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SENT EMAIL / SMS LOGS */}
        {activeNotifTab === 'messages' && (
          <div className="space-y-6">
            {/* MANUAL DISPATCH TRIGGER PANEL */}
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
              <span className="font-serif font-bold text-stone-900 text-xs uppercase tracking-wider block">
                Trigger Manual Customer Status Update Email/SMS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Select Customer Order</label>
                  <select
                    value={selectedLogOrder}
                    onChange={(e) => setSelectedLogOrder(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-xl p-2 font-medium text-stone-900 outline-none"
                  >
                    {orders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.orderNumber} - {o.customerName} ({o.orderStatus})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Channel Strategy</label>
                  <select
                    value={testChannel}
                    onChange={(e) => setTestChannel(e.target.value as any)}
                    className="w-full bg-white border border-stone-200 rounded-xl p-2 font-medium text-stone-900 outline-none"
                  >
                    <option value="Both">Both Email & SMS</option>
                    <option value="Email">Email Only</option>
                    <option value="SMS">SMS Only</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleSendTestMessage}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Dispatch Customer Alert
                  </button>
                </div>
              </div>
            </div>

            {/* SENT MESSAGES LOG TABLE */}
            <div className="space-y-3">
              <span className="font-bold text-xs text-stone-700">Audit History of Customer Communications</span>
              <div className="border border-stone-200 rounded-2xl overflow-hidden bg-white">
                <table className="w-full text-xs text-left">
                  <thead className="bg-stone-100 font-bold text-stone-600 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Recipient</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Order #</th>
                      <th className="p-3">Message Content Snippet</th>
                      <th className="p-3">Delivered At</th>
                      <th className="p-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {sentMessagesLog.map((log) => (
                      <tr key={log.id} className="hover:bg-stone-50">
                        <td className="p-3 font-bold">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] ${
                              log.type === 'Email'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-emerald-100 text-emerald-900'
                            }`}
                          >
                            {log.type === 'Email' ? <Mail className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                            {log.type}
                          </span>
                        </td>
                        <td className="p-3 font-semibold text-stone-900">{log.recipientName}</td>
                        <td className="p-3 font-mono text-[11px] text-stone-600">{log.recipientContact}</td>
                        <td className="p-3 font-mono font-bold text-amber-800">{log.orderNumber}</td>
                        <td className="p-3 max-w-xs text-stone-600">
                          <p className="line-clamp-2">{log.body}</p>
                        </td>
                        <td className="p-3 font-mono text-[10px] text-stone-400">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </td>
                        <td className="p-3 text-center">
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px] border border-emerald-200 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Delivered
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
