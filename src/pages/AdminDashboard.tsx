import React from 'react';
import { Users, ShoppingBag, Warehouse, Package, TrendingUp, AlertCircle, CheckCircle2, Clock, Search, Filter, MoreVertical, ChevronRight, ShieldCheck, Globe, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const AdminDashboard: React.FC = () => {
  const { users, orders, warehouse, parcels, currentPage, setCurrentPage } = useAppContext();

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Warehouse Items', value: warehouse.length, icon: Warehouse, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Active Parcels', value: parcels.length, icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'admin-users':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-zinc-900">User Management</h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Search users..." 
                    className="h-10 w-64 rounded-xl border border-zinc-100 bg-white pl-10 pr-4 text-sm outline-none focus:border-primary"
                  />
                </div>
                <Button variant="outline" size="sm" className="h-10 px-4 rounded-xl">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] border border-zinc-100 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-100">
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">User</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Role</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Balance</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {users.map((u) => (
                    <tr key={u.id} className="group hover:bg-zinc-50/50 transition-all">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 overflow-hidden rounded-full bg-zinc-100 border-2 border-white shadow-sm">
                            <img src={u.avatar} alt={u.name} className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-zinc-900">{u.name}</p>
                            <p className="text-[10px] text-zinc-400 font-bold">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`rounded-lg px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          u.role === 'admin' ? 'bg-indigo-100 text-indigo-600' : 'bg-zinc-100 text-zinc-600'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">${u.balance.toFixed(2)}</p>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span className="text-xs font-bold text-zinc-600">Active</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-white hover:text-primary hover:shadow-sm ml-auto">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'admin-orders':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-zinc-900">Order Control</h3>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="h-10 px-4 rounded-xl">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter Status
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] border border-zinc-100 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-100">
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Order ID</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">User</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Total</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {orders.map((o) => (
                    <tr key={o.id} className="group hover:bg-zinc-50/50 transition-all">
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">{o.id}</p>
                        <p className="text-[10px] text-zinc-400 font-bold">{o.date}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">{o.userEmail}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">${o.total.toFixed(2)}</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`rounded-lg px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                          o.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 
                          o.status === 'Purchased' ? 'bg-blue-100 text-blue-600' :
                          'bg-emerald-100 text-emerald-600'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="text-xs font-bold text-primary hover:underline">Update Status</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'admin-warehouse':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-zinc-900">Warehouse Operations</h3>
              <Button size="sm" className="h-10 px-4 rounded-xl">
                Add New Arrival
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {warehouse.map((item) => (
                <div key={item.id} className="rounded-[2rem] border border-zinc-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-16 w-16 overflow-hidden rounded-2xl bg-zinc-50">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900">{item.name}</h4>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="text-zinc-500">QC Status:</span>
                    <span className="font-bold text-emerald-500">{item.qcStatus}</span>
                  </div>
                  <Button variant="outline" className="w-full h-10 rounded-xl text-xs font-bold">Manage Item</Button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'admin-parcels':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-zinc-900">Parcel Logistics</h3>
              <Button size="sm" className="h-10 px-4 rounded-xl">
                Create Shipment
              </Button>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] border border-zinc-100 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-100">
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Parcel ID</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Method</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Tracking</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {parcels.map((p) => (
                    <tr key={p.id} className="group hover:bg-zinc-50/50 transition-all">
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">{p.id}</p>
                        <p className="text-[10px] text-zinc-400 font-bold">{p.date}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">{p.shippingMethod}</p>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-zinc-900">{p.trackingNumber}</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className="rounded-lg bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                          {p.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="text-xs font-bold text-primary hover:underline">Track</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'admin-analytics':
        return (
          <div className="space-y-10">
            <h3 className="text-2xl font-extrabold text-zinc-900">Platform Analytics</h3>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-[2.5rem] border border-zinc-100 bg-white p-8 shadow-sm">
                <h4 className="font-bold text-zinc-900 mb-6">Monthly Revenue</h4>
                <div className="h-64 flex items-end gap-2">
                  {[40, 60, 45, 70, 85, 65, 90].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/10 rounded-t-xl relative group">
                      <div 
                        className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-xl transition-all group-hover:bg-primary/80" 
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </div>
              <div className="rounded-[2.5rem] border border-zinc-100 bg-white p-8 shadow-sm">
                <h4 className="font-bold text-zinc-900 mb-6">Order Distribution</h4>
                <div className="space-y-6">
                  {[
                    { label: 'Electronics', value: 45, color: 'bg-blue-500' },
                    { label: 'Fashion', value: 30, color: 'bg-pink-500' },
                    { label: 'Home & Living', value: 15, color: 'bg-emerald-500' },
                    { label: 'Others', value: 10, color: 'bg-zinc-400' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-zinc-600">{item.label}</span>
                        <span className="text-zinc-900">{item.value}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-zinc-100 overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'admin-settings':
        return (
          <div className="max-w-3xl space-y-10">
            <h3 className="text-2xl font-extrabold text-zinc-900">Site Settings</h3>
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm space-y-6">
                <h4 className="font-bold text-zinc-900">General Configuration</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Platform Name</label>
                    <input type="text" defaultValue="Katune" className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Support Email</label>
                    <input type="email" defaultValue="support@katune.com" className="h-12 w-full rounded-xl border border-zinc-100 bg-zinc-50 px-4 text-sm font-bold outline-none focus:bg-white focus:ring-2 focus:ring-primary/20" />
                  </div>
                </div>
              </div>
              <div className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm space-y-6">
                <h4 className="font-bold text-zinc-900">Maintenance Mode</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Enable Maintenance Mode</p>
                    <p className="text-xs text-zinc-500">Only administrators will be able to access the site.</p>
                  </div>
                  <div className="h-6 w-12 rounded-full bg-zinc-200 relative cursor-pointer">
                    <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              </div>
              <Button className="w-full h-12 rounded-xl font-black bg-primary">SAVE SETTINGS</Button>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg}`}>
                      <stat.icon className={`h-7 w-7 ${stat.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-xs font-bold">+12%</span>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</p>
                  <h3 className="text-3xl font-extrabold text-zinc-900 mt-1">{stat.value}</h3>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
              {/* Recent Activity & Users */}
              <div className="lg:col-span-2 space-y-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold text-zinc-900">Recent Activity</h3>
                    <button className="text-xs font-bold text-primary hover:underline">View Log</button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { user: 'admin@getuni.com', action: 'Updated warehouse item QC status', time: '2 mins ago', icon: Warehouse, color: 'text-amber-500', bg: 'bg-amber-50' },
                      { user: 'mustafa@gmail.com', action: 'Placed a new purchasing order', time: '15 mins ago', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/5' },
                      { user: 'system', action: 'Daily database backup completed', time: '1 hour ago', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    ].map((act, i) => (
                      <div key={i} className="flex items-center gap-4 rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm">
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${act.bg} ${act.color}`}>
                          <act.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-zinc-900 truncate">{act.action}</p>
                          <p className="text-xs text-zinc-500">{act.user} • {act.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold text-zinc-900">Recent Users</h3>
                    <button onClick={() => setCurrentPage('admin-users')} className="text-xs font-bold text-primary hover:underline">View All</button>
                  </div>
                  <div className="overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-sm">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-zinc-50 border-b border-zinc-100">
                          <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">User</th>
                          <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Role</th>
                          <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-50">
                        {users.slice(0, 3).map((u) => (
                          <tr key={u.id} className="group hover:bg-zinc-50/50 transition-all">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-4">
                                <div className="h-10 w-10 overflow-hidden rounded-full bg-zinc-100 border-2 border-white shadow-sm">
                                  <img src={u.avatar} alt={u.name} className="h-full w-full object-cover" />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-zinc-900">{u.name}</p>
                                  <p className="text-[10px] text-zinc-400 font-bold">{u.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <span className={`rounded-lg px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                                u.role === 'admin' ? 'bg-indigo-100 text-indigo-600' : 'bg-zinc-100 text-zinc-600'
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <button className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-white hover:text-primary hover:shadow-sm ml-auto">
                                <MoreVertical className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Quick Actions & System Status */}
              <div className="space-y-10">
                <div className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm space-y-8">
                  <h3 className="text-xl font-extrabold text-zinc-900">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Add User', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', action: () => setCurrentPage('admin-users') },
                      { label: 'New Order', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/5', action: () => setCurrentPage('admin-orders') },
                      { label: 'QC Check', icon: Warehouse, color: 'text-amber-600', bg: 'bg-amber-50', action: () => setCurrentPage('admin-warehouse') },
                      { label: 'Shipment', icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50', action: () => setCurrentPage('admin-parcels') },
                    ].map((item, i) => (
                      <button 
                        key={i} 
                        onClick={item.action}
                        className="flex flex-col items-center gap-3 rounded-2xl p-6 transition-all hover:bg-zinc-50 border border-transparent hover:border-zinc-100"
                      >
                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg} ${item.color}`}>
                          <item.icon className="h-6 w-6" />
                        </div>
                        <span className="text-xs font-bold text-zinc-600">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm space-y-8">
                  <h3 className="text-xl font-extrabold text-zinc-900">System Health</h3>
                  
                  <div className="space-y-6">
                    {[
                      { label: 'API Gateway', status: 'Operational', icon: CheckCircle2, color: 'text-emerald-500' },
                      { label: 'Payment Processor', status: 'Operational', icon: CheckCircle2, color: 'text-emerald-500' },
                      { label: 'Warehouse Sync', status: 'Delayed', icon: Clock, color: 'text-amber-500' },
                      { label: 'Email Service', status: 'Operational', icon: CheckCircle2, color: 'text-emerald-500' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className={`h-5 w-5 ${item.color}`} />
                          <span className="text-sm font-bold text-zinc-700">{item.label}</span>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{item.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <ShieldCheck className="h-4 w-4" />
            Admin Control Panel
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">
            {currentPage === 'admin-dashboard' ? 'System Overview' : 
             currentPage === 'admin-users' ? 'User Management' :
             currentPage === 'admin-orders' ? 'Order Control' :
             currentPage === 'admin-warehouse' ? 'Warehouse Ops' :
             currentPage === 'admin-parcels' ? 'Parcel Logistics' :
             currentPage === 'admin-analytics' ? 'Platform Analytics' : 'System Overview'}
          </h1>
          <p className="text-zinc-500">Real-time monitoring and management of the Katune platform.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-11 px-6" onClick={() => setCurrentPage('admin-settings')}>
            <Globe className="mr-2 h-4 w-4" />
            Site Settings
          </Button>
          <Button size="sm" className="h-11 px-6 shadow-xl shadow-primary/20" onClick={() => setCurrentPage('admin-analytics')}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Analytics Report
          </Button>
        </div>
      </div>

      {renderContent()}
    </div>
  );
};
