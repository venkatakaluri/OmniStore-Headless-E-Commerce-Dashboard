import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Users, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Mon', sales: 4000 }, { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 }, { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 }, { name: 'Sat', sales: 2390 }, { name: 'Sun', sales: 3490 },
];

const StatCard = ({ title, value, icon: Icon, trend }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-black/5 rounded-xl">
        <Icon size={24} className="text-black" />
      </div>
      <span className="flex items-center text-green-500 text-sm font-bold bg-green-50 px-2 py-1 rounded-lg">
        +{trend}% <ArrowUpRight size={14} />
      </span>
    </div>
    <div className="text-gray-500 text-sm font-medium">{title}</div>
    <div className="text-3xl font-bold mt-1 text-gray-900">{value}</div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      {/* Sidebar (Visual Only) */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:block p-6">
        <div className="text-2xl font-black mb-10">OMNI<span className="text-blue-600">.</span></div>
        <div className="space-y-1">
            {['Overview', 'Products', 'Orders', 'Customers'].map(item => (
                <div key={item} className={`p-3 rounded-lg cursor-pointer font-medium ${item === 'Overview' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                    {item}
                </div>
            ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back, Admin</p>
            </div>
            <img src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff" className="w-10 h-10 rounded-full" alt="Profile" />
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard title="Total Revenue" value="$54,230" icon={DollarSign} trend="12.5" />
            <StatCard title="Total Orders" value="1,240" icon={ShoppingBag} trend="8.2" />
            <StatCard title="New Customers" value="840" icon={Users} trend="2.4" />
        </div>

        {/* Chart Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <h3 className="text-lg font-bold mb-6">Revenue Analytics</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                        <Tooltip />
                        <Area type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
      </main>
    </div>
  );
}
