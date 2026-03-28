import React, { useState, useEffect } from 'react';
import { LayoutGrid, Utensils, ClipboardList, Users, Star, Settings, Edit2, Zap, Download, Loader2, RefreshCw, Wifi, WifiOff, ChevronRight } from 'lucide-react';
import profilePic from './assets/idreespicfordarbar.jpeg';

const API_URL = 'https://restaurant-dashboard-backend-production.up.railway.app/api';

const api = {
  get: async (path) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}${path}`, { headers: { Authorization: `Bearer ${token}` } });
    return res.json();
  },
  patch: async (path, body) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}${path}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    return res.json();
  },
};

const FOOD_IMAGES = {
  'Chicken Burger':   'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop',
  'Spicy Zinger':     'https://images.unsplash.com/photo-1619096252214-bb06994191d3?q=80&w=400&auto=format&fit=crop',
  'BBQ Pizza':        'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop',
  'Chicken Karahi':   'https://images.unsplash.com/photo-1626132646529-500637532537?q=80&w=400&auto=format&fit=crop',
  'Mutton Karahi':    'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?q=80&w=400&auto=format&fit=crop',
  'Fries':            'https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=400&auto=format&fit=crop',
  'Mango Lassi':      'https://images.unsplash.com/photo-1605752703597-55c6246cddb3?q=80&w=400&auto=format&fit=crop',
  'Zinger Deal':      'https://images.unsplash.com/photo-1561758033-7e924f619b47?q=80&w=400&auto=format&fit=crop',
  'Chapli Kebab':     'https://images.unsplash.com/photo-1599487489011-f88ffb439f24?q=80&w=400&auto=format&fit=crop',
  'Seekh Kebab':      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=400&auto=format&fit=crop',
  'Chicken Shawarma': 'https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=400&auto=format&fit=crop',
  'Chicken Shashlik': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400&auto=format&fit=crop',
  'Biryani':          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop',
  'Naan':             'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&auto=format&fit=crop',
  'default':          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop',
};

const getFoodImage = (name, existingImg) => {
  if (existingImg && existingImg.startsWith('http')) return existingImg;
  return FOOD_IMAGES[name] || FOOD_IMAGES['default'];
};

const HoverMenuCard = ({ item, onToggle, showToggle }) => {
  const [hovered, setHovered] = useState(false);
  const img = getFoodImage(item.name, item.img);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        transform: hovered ? 'scale(1.06)' : 'scale(1)',
        boxShadow: hovered ? '0 20px 40px rgba(0,0,0,0.13)' : '0 1px 4px rgba(0,0,0,0.05)',
        zIndex: hovered ? 10 : 1,
        position: 'relative',
      }}
      className={`bg-white p-4 rounded-3xl border cursor-pointer ${!item.isAvailable ? 'opacity-50' : 'border-gray-100'}`}
    >
      <div className="relative">
        <img src={img} alt={item.name} className="w-full h-32 object-cover rounded-2xl mb-4" />
        {hovered && item.description && (
          <div className="absolute bottom-4 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 rounded-b-2xl">
            <p className="text-white text-[10px] leading-tight">{item.description}</p>
          </div>
        )}
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800 text-sm">{item.name}</h3>
          <p className="text-red-500 font-bold">${item.price?.toFixed(2)}</p>
          <p className="text-[10px] uppercase text-gray-400 font-semibold tracking-widest mt-0.5">{item.category}</p>
        </div>
        <Edit2 className="w-4 h-4 text-gray-300" />
      </div>
      {showToggle && (
        <button onClick={() => onToggle(item._id)}
          className={`mt-3 w-full text-xs py-1.5 rounded-lg font-semibold transition-colors ${item.isAvailable ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-red-50 text-red-500 hover:bg-red-100'}`}>
          {item.isAvailable ? '✓ Available' : '✗ Unavailable'}
        </button>
      )}
    </div>
  );
};

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('idrees@darbar.com');
  const [password, setPassword] = useState('darbar123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      }).then(r => r.json());
      if (data.success) { localStorage.setItem('token', data.token); onLogin(data.user); }
      else setError(data.message || 'Login failed');
    } catch { setError('Cannot connect to server.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop" alt="Restaurant" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.45) 100%)' }}></div>
        <div className="relative z-10 flex flex-col justify-between p-14 text-white w-full">
          <div className="flex items-center gap-3">
            <img src={profilePic} alt="Idrees" className="w-10 h-10 rounded-full object-cover border-2 border-red-400" />
            <span className="font-bold text-lg tracking-tight">Idrees Darbar</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-red-400 font-bold mb-4">Restaurant Management</p>
            <h1 className="text-5xl font-extrabold tracking-tighter leading-tight mb-6">The taste of<br />tradition, served<br />with precision.</h1>
            <div className="flex gap-3 mt-8">
              {['Chicken Karahi', 'Mutton Karahi', 'Mango Lassi'].map(name => (
                <div key={name} className="flex-1 rounded-2xl overflow-hidden relative" style={{ height: '90px' }}>
                  <img src={getFoodImage(name, '')} alt={name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                    <p className="text-white text-[10px] font-bold">{name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center bg-white p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex justify-center mb-8">
            <img src={profilePic} alt="Idrees" className="w-16 h-16 rounded-full object-cover border-2 border-red-500" />
          </div>
          <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Welcome back</p>
          <h2 className="text-3xl font-extrabold tracking-tighter text-gray-900 mb-8">Sign in to your<br />dashboard</h2>
          {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl mb-6">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-400 transition-colors bg-gray-50" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-red-400 transition-colors bg-gray-50" />
            </div>
            <button type="submit" disabled={loading} className="w-full text-white rounded-xl py-4 font-semibold flex items-center justify-center gap-2 transition-all" style={{ background: loading ? '#999' : '#000' }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Sign In <ChevronRight className="w-4 h-4" /></>}
            </button>
          </form>
          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-2">Demo Accounts</p>
            <p className="text-xs text-gray-600">🔑 Owner: idrees@darbar.com · darbar123</p>
            <p className="text-xs text-gray-600">🔑 Manager: ahmed@darbar.com · manager123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/auth/me').then(data => {
        if (data.success) setUser(data.user);
        else localStorage.removeItem('token');
      });
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuRes, ordersRes, customersRes, statsRes] = await Promise.all([
        api.get('/menu'), api.get('/orders?date=today'), api.get('/customers'), api.get('/orders/stats'),
      ]);
      if (menuRes.success) setMenuItems(menuRes.data);
      if (ordersRes.success) setOrders(ordersRes.data);
      if (customersRes.success) setCustomers(customersRes.data);
      if (statsRes.success) setStats(statsRes.data);
      setApiStatus(true);
    } catch { setApiStatus(false); }
    setLoading(false);
  };

  useEffect(() => { if (user) fetchData(); }, [user]);

  if (!user) return <LoginPage onLogin={setUser} />;

  return (
    <div className="min-h-screen flex bg-gray-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={() => { localStorage.removeItem('token'); setUser(null); }} />
      <MainPanel activeTab={activeTab} menuItems={menuItems} orders={orders} customers={customers} stats={stats} loading={loading} onRefresh={fetchData}
        onUpdateOrderStatus={async (id, status) => { await api.patch(`/orders/${id}/status`, { status }); fetchData(); }}
        onToggleMenuItem={async (id) => { await api.patch(`/menu/${id}/toggle`, {}); fetchData(); }}
      />
      <UtilityPanel apiStatus={apiStatus} stats={stats} onRefresh={fetchData} />
    </div>
  );
}

const Sidebar = ({ activeTab, setActiveTab, user, onLogout }) => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutGrid }, { name: 'Menu', icon: Utensils },
    { name: 'Orders', icon: ClipboardList }, { name: 'Customers', icon: Users },
    { name: 'Specials', icon: Star }, { name: 'Settings', icon: Settings },
  ];
  return (
    <aside className="w-20 lg:w-24 border-r border-gray-100 flex flex-col items-center py-10 justify-between flex-shrink-0 bg-white">
      <div className="w-10 h-10 rounded-full border-2 border-red-500 overflow-hidden">
        <img src={profilePic} alt="Idrees" className="w-full h-full object-cover" />
      </div>
      <nav className="flex flex-col gap-y-6">
        {navItems.map((item) => (
          <div key={item.name} onClick={() => setActiveTab(item.name)} className="relative group flex flex-col items-center cursor-pointer">
            {activeTab === item.name && <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 h-8 w-1 bg-red-500 rounded-r"></div>}
            <item.icon className={`w-6 h-6 mb-1.5 transition-colors ${activeTab === item.name ? 'text-red-500' : 'text-gray-400 group-hover:text-gray-800'}`} strokeWidth={activeTab === item.name ? 2 : 1.5} />
            <span className={`text-[10px] uppercase font-semibold tracking-widest ${activeTab === item.name ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-800'}`}>{item.name}</span>
          </div>
        ))}
      </nav>
      <div className="text-center">
        <img src={profilePic} alt="Idrees" className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 mx-auto mb-2" />
        <p className="text-[11px] font-bold text-gray-800">{user?.name}</p>
        <p className="text-[10px] text-gray-400 capitalize">{user?.role}</p>
        <p onClick={onLogout} className="text-[9px] text-red-500 mt-1 hover:underline cursor-pointer">Logout</p>
      </div>
    </aside>
  );
};

const MainPanel = ({ activeTab, menuItems, orders, customers, stats, loading, onRefresh, onUpdateOrderStatus, onToggleMenuItem }) => {
  if (loading) return (
    <main className="flex-1 flex items-center justify-center border-r border-gray-100">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
        <p className="text-gray-400 text-sm">Loading live data...</p>
      </div>
    </main>
  );
  return (
    <main className="flex-1 p-8 xl:p-12 overflow-y-auto border-r border-gray-100">
      {activeTab === 'Dashboard' && <DashboardTab menuItems={menuItems} orders={orders} stats={stats} onRefresh={onRefresh} onUpdateOrderStatus={onUpdateOrderStatus} onToggleMenuItem={onToggleMenuItem} />}
      {activeTab === 'Menu' && <MenuTab menuItems={menuItems} onToggle={onToggleMenuItem} onRefresh={onRefresh} />}
      {activeTab === 'Orders' && <OrdersTab orders={orders} onUpdateStatus={onUpdateOrderStatus} onRefresh={onRefresh} />}
      {activeTab === 'Customers' && <CustomersTab customers={customers} onRefresh={onRefresh} />}
      {activeTab === 'Specials' && <SpecialsTab menuItems={menuItems} />}
      {activeTab === 'Settings' && <SettingsTab />}
    </main>
  );
};

const statusColors = {
  pending: 'bg-gray-100 text-gray-700', confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-amber-100 text-amber-800', ready: 'bg-emerald-100 text-emerald-800',
  delivered: 'bg-gray-100 text-gray-400', cancelled: 'bg-red-100 text-red-600',
};
const nextStatus = { pending: 'confirmed', confirmed: 'preparing', preparing: 'ready', ready: 'delivered' };

const DashboardTab = ({ menuItems, orders, stats, onRefresh, onUpdateOrderStatus, onToggleMenuItem }) => (
  <div>
    <header className="mb-10">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Live Dashboard</span>
        <button onClick={onRefresh} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-800 transition-colors"><RefreshCw className="w-3.5 h-3.5" /> Refresh</button>
      </div>
      <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter text-black mt-4 mb-2">Idrees Darbar Control.</h1>
      <p className="text-gray-400 text-lg max-w-3xl">Live data from your MongoDB database.</p>
    </header>
    {stats && (
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatCard label="Today's Orders" value={stats.todayOrders} color="text-black" />
        <StatCard label="Today's Revenue" value={`$${stats.todayRevenue?.toFixed(2) || '0.00'}`} color="text-red-500" />
        <StatCard label="Menu Items" value={menuItems.length} color="text-black" />
      </div>
    )}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 mb-12">
      <div className="xl:col-span-2">
        <h2 className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-6">Menu Items ({menuItems.length})</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {menuItems.slice(0, 6).map(item => <HoverMenuCard key={item._id} item={item} onToggle={onToggleMenuItem} showToggle={false} />)}
        </div>
      </div>
      <div>
        <h2 className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-6">Today's Orders ({orders.length})</h2>
        <div className="space-y-4">
          {orders.length === 0 ? <p className="text-gray-400 text-sm">No orders today yet.</p>
            : orders.slice(0, 5).map(order => <OrderCard key={order._id} order={order} />)}
        </div>
      </div>
    </div>
    <section>
      <h2 className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-6">Daily Specials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {menuItems.filter(i => i.isSpecial).length === 0 ? <p className="text-gray-400 text-sm">No specials set.</p>
          : menuItems.filter(i => i.isSpecial).slice(0, 2).map(item => (
            <SpecialCard key={item._id} name={item.name} desc={item.description} img={getFoodImage(item.name, item.img)} active />
          ))}
      </div>
    </section>
  </div>
);

const StatCard = ({ label, value, color }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
    <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-2">{label}</p>
    <p className={`text-3xl font-extrabold tracking-tighter ${color}`}>{value}</p>
  </div>
);

const MenuTab = ({ menuItems, onToggle, onRefresh }) => (
  <div>
    <header className="flex items-center justify-between mb-10">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Menu Management</span>
        <h1 className="text-4xl font-extrabold tracking-tighter text-black mt-4">All Menu Items</h1>
      </div>
      <button onClick={onRefresh} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-800"><RefreshCw className="w-3.5 h-3.5" /> Refresh</button>
    </header>
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
      {menuItems.map(item => <HoverMenuCard key={item._id} item={item} onToggle={onToggle} showToggle={true} />)}
    </div>
  </div>
);

const OrdersTab = ({ orders, onUpdateStatus, onRefresh }) => (
  <div>
    <header className="flex items-center justify-between mb-10">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Live Orders</span>
        <h1 className="text-4xl font-extrabold tracking-tighter text-black mt-4">Today's Orders</h1>
      </div>
      <button onClick={onRefresh} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-800"><RefreshCw className="w-3.5 h-3.5" /> Refresh</button>
    </header>
    {orders.length === 0 ? <div className="text-center py-20 text-gray-400">No orders today yet.</div>
      : <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-bold text-gray-800">{order.customerName}</p>
                  <span className="text-xs text-gray-400">#{order.orderNumber}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${statusColors[order.status]}`}>{order.status}</span>
                </div>
                <p className="text-sm text-gray-400">{order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
                <p className="text-xs text-gray-400 mt-1 capitalize">{order.orderType} {order.tableNumber ? `· Table ${order.tableNumber}` : ''}</p>
              </div>
              <div className="flex flex-col items-end gap-3">
                <p className="font-bold text-gray-800 text-lg">${order.total.toFixed(2)}</p>
                {nextStatus[order.status] && (
                  <button onClick={() => onUpdateStatus(order._id, nextStatus[order.status])}
                    className="text-xs bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors capitalize">
                    Mark {nextStatus[order.status]}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
    }
  </div>
);

const CustomersTab = ({ customers, onRefresh }) => (
  <div>
    <header className="flex items-center justify-between mb-10">
      <div>
        <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Customers</span>
        <h1 className="text-4xl font-extrabold tracking-tighter text-black mt-4">Customer Database</h1>
      </div>
      <button onClick={onRefresh} className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-800"><RefreshCw className="w-3.5 h-3.5" /> Refresh</button>
    </header>
    <div className="space-y-4">
      {customers.map(c => (
        <div key={c._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-800 text-lg">{c.name.charAt(0)}</div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">{c.name}</p>
                {c.isVIP && <span className="text-[10px] bg-yellow-100 text-yellow-700 font-bold px-2 py-0.5 rounded-full">⭐ VIP</span>}
              </div>
              <p className="text-sm text-gray-400">{c.phone || c.email || 'No contact info'}</p>
            </div>
          </div>
          <div className="flex gap-8 text-center">
            <div><p className="text-lg font-bold text-gray-800">{c.totalOrders}</p><p className="text-[10px] uppercase text-gray-400 font-semibold tracking-widest">Orders</p></div>
            <div><p className="text-lg font-bold text-red-500">${c.totalSpent.toFixed(2)}</p><p className="text-[10px] uppercase text-gray-400 font-semibold tracking-widest">Spent</p></div>
            <div><p className="text-lg font-bold text-gray-800">{c.loyaltyPoints}</p><p className="text-[10px] uppercase text-gray-400 font-semibold tracking-widest">Points</p></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SpecialsTab = ({ menuItems }) => {
  const specials = menuItems.filter(i => i.isSpecial);
  return (
    <div>
      <header className="mb-10">
        <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Daily Specials</span>
        <h1 className="text-4xl font-extrabold tracking-tighter text-black mt-4">Today's Specials</h1>
      </header>
      {specials.length === 0 ? <p className="text-gray-400">No specials set.</p>
        : <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specials.map(item => <SpecialCard key={item._id} name={item.name} desc={item.description} img={getFoodImage(item.name, item.img)} active />)}
          </div>
      }
    </div>
  );
};

const SettingsTab = () => (
  <div>
    <header className="mb-10">
      <span className="text-xs uppercase font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full">Settings</span>
      <h1 className="text-4xl font-extrabold tracking-tighter text-black mt-4">System Settings</h1>
    </header>
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-lg">
      <p className="text-gray-400 text-sm mb-4">Your backend API is connected at:</p>
      <code className="block bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 break-all">{API_URL}</code>
      <p className="text-gray-400 text-sm mt-6">To change settings, update your Railway environment variables.</p>
    </div>
  </div>
);

const OrderCard = ({ order }) => (
  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between">
    <div>
      <p className="font-semibold text-gray-800">{order.customerName}</p>
      <p className="text-sm text-gray-400 mb-2">{order.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
      <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${statusColors[order.status]}`}>{order.status}</span>
    </div>
    <p className="font-bold text-gray-800">${order.total?.toFixed(2)}</p>
  </div>
);

const SpecialCard = ({ name, desc, img, active }) => (
  <div className={`relative bg-white rounded-3xl overflow-hidden border transition-all duration-300 ${active ? 'border-yellow-400 border-4 shadow-md' : 'border-gray-100 shadow-sm'}`}>
    <img src={img} alt={name} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold tracking-tight text-black mb-1.5">{name}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
    {active && <Zap className="absolute top-4 right-4 w-6 h-6 text-yellow-400 fill-yellow-400" />}
  </div>
);

const UtilityPanel = ({ apiStatus, stats, onRefresh }) => {
  const [onlineOrders, setOnlineOrders] = useState(true);
  const [reservations, setReservations] = useState(false);
  return (
    <aside className="w-80 lg:w-96 p-10 flex flex-col justify-between flex-shrink-0 bg-white/70 backdrop-blur-lg border-l border-gray-100">
      <div>
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xs uppercase font-bold tracking-widest text-gray-400">Controls</h2>
          <div className={`flex items-center gap-1.5 text-xs font-semibold ${apiStatus ? 'text-emerald-600' : 'text-red-500'}`}>
            {apiStatus ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {apiStatus ? 'Live' : 'Offline'}
          </div>
        </div>
        {stats && (
          <div className="bg-gray-50 rounded-2xl p-5 mb-8">
            <p className="text-xs uppercase font-bold tracking-widest text-gray-400 mb-3">Today's Summary</p>
            <div className="space-y-2">
              {Object.entries(stats.statusBreakdown || {}).map(([status, count]) => (
                <div key={status} className="flex justify-between text-sm">
                  <span className="text-gray-400 capitalize">{status}</span>
                  <span className="font-bold text-gray-800">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <section className="space-y-6 mb-12">
          <Switch label="Enable Online Orders" checked={onlineOrders} onChange={setOnlineOrders} />
          <Switch label="Accept Reservations" checked={reservations} onChange={setReservations} />
          <Switch label="Auto-confirm Orders" checked={true} />
        </section>
        <section className="space-y-8">
          <AppleSlider label="Daily order capacity" value={85} unit="orders" />
          <AppleSlider label="Discount percentage" value={10} unit="%" red />
          <AppleSlider label="Popular dish priority" value={4} max={5} unit="/ 5" />
        </section>
      </div>
      <section className="border-t border-gray-100 pt-8 mt-8">
        <button onClick={onRefresh} className="w-full bg-black text-white rounded-xl py-3.5 flex items-center justify-center gap-2.5 font-semibold transition-all hover:bg-gray-800 active:scale-[0.98]">
          <Download className="w-5 h-5" /> Download Daily Report
        </button>
        <p className="text-xs text-gray-400 text-center mt-3">Export today's performance for Idrees Darbar.</p>
      </section>
    </aside>
  );
};

const Switch = ({ label, checked, onChange }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm font-medium text-gray-800">{label}</span>
    <button onClick={() => onChange?.(!checked)} className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${checked ? 'bg-black' : 'bg-gray-200'}`}>
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  </div>
);

const AppleSlider = ({ label, value, unit, max = 100, red }) => (
  <div>
    <div className="flex justify-between items-baseline mb-2">
      <label className="text-sm font-medium text-gray-800">{label}</label>
      <span className={`font-bold ${red ? 'text-red-500' : 'text-gray-800'}`}>{value}<span className="text-xs text-gray-400 ml-1 font-medium">{unit}</span></span>
    </div>
    <input type="range" max={max} defaultValue={value} className="w-full appearance-none bg-transparent" />
  </div>
);

export default App;
