import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, ShoppingBag, Store, Tag, Map, Users, Lightbulb, Wallet, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

const Analytics = () => {
  const [summaryData, setSummaryData] = useState(null);
  const [forecastingData, setForecastingData] = useState(null);
  const [patternsData, setPatternsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Budget Combo Form
  const [budgetInput, setBudgetInput] = useState(2500);
  const [comboResult, setComboResult] = useState(null);
  const [comboLoading, setComboLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, fRes, patRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/forecasting'),
          api.get('/analytics/customer-patterns')
        ]);
        setSummaryData(sumRes.data);
        setForecastingData(fRes.data);
        setPatternsData(patRes.data);
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load analytics.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handlePredictCombo = async (e) => {
    e.preventDefault();
    setComboLoading(true);
    try {
      const res = await api.get(`/analytics/budget-combo?budget=${budgetInput}`);
      setComboResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setComboLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Crunching millions of data points via AI...</p>
        </div>
      </div>
    );
  }

  if (error || !summaryData) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex flex-col items-center max-w-md mx-auto mt-12">
        <p className="font-semibold">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg hover:bg-red-50">Retry</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI Analytics Hub</h1>
          <p className="text-gray-500 mt-2">Deep learning insights traversing region, behaviors, and budget maximization.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Profits Generated</p>
            <h3 className="text-2xl font-bold text-gray-900">₹{summaryData.total_profit?.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Items Sold</p>
            <h3 className="text-2xl font-bold text-gray-900">{summaryData.total_items_sold?.toLocaleString('en-IN')}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <ShoppingBag size={24} />
          </div>
        </div>
        
        {/* New Prediction KPIs */}
        <div className="bg-black p-6 rounded-3xl shadow-lg border border-gray-800 text-white flex items-center gap-4 lg:col-span-2">
           <Map size={36} className="text-gray-400" />
           <div>
             <h3 className="text-xl font-bold mb-1 uppercase tracking-wide">Regional AI Forecasting</h3>
             <ul className="text-gray-300 text-sm space-y-1">
               {forecastingData?.insights?.map((msg, i) => (
                 <li key={i} className="flex gap-2 items-start opacity-90"><TrendingUp size={14} className="mt-1 flex-shrink-0 text-white" /> {msg}</li>
               ))}
             </ul>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Timeline Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="text-black" size={20} />
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-widest text-xs">Profit Trajectory (Monthly)</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={summaryData.timeline} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000000" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} tickFormatter={(val) => `₹${val/1000}k`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <RechartsTooltip cursor={{stroke: '#000000', strokeWidth: 1, strokeDasharray: '3 3'}} contentStyle={{borderRadius: '1px', border: '1px solid black', boxShadow: 'none'}} formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Profit']} />
                <Area type="monotone" dataKey="profit" stroke="#000000" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Pattern Analysis */}
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Users className="text-pink-500" size={20} />
            <h2 className="text-lg font-bold text-gray-900">Purchase Patterns</h2>
          </div>
          
          <div className="space-y-4">
             {patternsData?.insights?.map((insight, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex gap-3 items-start">
                   <Lightbulb size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                   <p className="text-sm text-gray-700">{insight}</p>
                </div>
             ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4 text-center">
             <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">High Spenders</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{patternsData?.high_spenders}</p>
             </div>
             <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Freq. Buyers</p>
                <p className="text-xl font-bold text-gray-900 mt-1">{patternsData?.frequent_buyers}</p>
             </div>
          </div>
        </div>

        {/* Dynamic Value Maximizer */}
        <div className="lg:col-span-3 bg-black p-8 rounded-3xl shadow-xl flex flex-col md:flex-row gap-8 items-center border border-gray-900">
           <div className="w-full md:w-1/3 space-y-4">
              <div className="flex items-center gap-2">
                <Wallet className="text-white" size={24} />
                <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Budget Maximizer</h2>
              </div>
              <p className="text-gray-400 text-sm">Input capacity bounds, and our Greedy AI algorithm constructs maximum categorical diversity output.</p>
              
              <form onSubmit={handlePredictCombo} className="flex gap-2 pt-2">
                 <input 
                    type="number" 
                    value={budgetInput}
                    onChange={(e) => setBudgetInput(e.target.value)}
                    className="flex-1 bg-white border border-gray-300 text-black rounded-none px-4 py-3 focus:outline-none focus:ring-1 focus:ring-black placeholder-gray-400"
                    placeholder="₹ Budget..."
                    required
                 />
                 <button disabled={comboLoading} className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-none transition-all uppercase tracking-wider text-sm disabled:opacity-50 border border-gray-600">
                    Predict
                 </button>
              </form>
           </div>
           
           <div className="w-full md:w-2/3">
              {comboResult ? (
                 <div className="bg-gray-800 border border-gray-700 p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-4">
                       <h3 className="text-white font-semibold">Optimal Combo Assembled:</h3>
                       <span className="text-green-400 font-mono bg-gray-900 px-3 py-1 rounded-lg border border-gray-700">Total: ₹{comboResult.total_cost?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-52 overflow-y-auto custom-scrollbar">
                       {comboResult.recommendations?.map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl border border-gray-700/50">
                             <div className="flex items-center gap-3">
                                <CheckCircle2 className="text-green-400" size={16} />
                                <div>
                                  <p className="text-sm font-medium text-white">{item.item}</p>
                                  <p className="text-xs text-gray-400">{item.category}</p>
                                </div>
                             </div>
                             <span className="text-sm font-mono text-gray-300">₹{item.estimated_price}</span>
                          </div>
                       ))}
                       {comboResult.recommendations?.length === 0 && (
                          <div className="col-span-2 text-gray-400 text-sm italic text-center py-4">Budget too strict to recommend high-value items. Increase budget.</div>
                       )}
                    </div>
                 </div>
              ) : (
                 <div className="h-full min-h-32 flex items-center justify-center border-2 border-dashed border-gray-700 rounded-2xl">
                    <p className="text-gray-500 font-medium">No active prediction. Run the maximizer.</p>
                 </div>
              )}
           </div>
        </div>

        {/* Old Categorical stuff pushed down */}
        <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 lg:col-span-1">
             <div className="flex items-center gap-2 mb-6">
               <Tag className="text-pink-500" size={20} />
               <h2 className="text-lg font-bold text-gray-900">Profit by Category</h2>
             </div>
             <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie data={summaryData.categories} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="profit" nameKey="category">
                     {summaryData.categories.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <RechartsTooltip formatter={(val) => `₹${val.toLocaleString('en-IN')}`} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
             <div className="mt-4 grid grid-cols-2 gap-4">
                {summaryData.categories.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                    <span className="text-sm font-medium text-gray-600">{c.category}</span>
                  </div>
                ))}
             </div>
           </div>

           <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 lg:col-span-2">
             <div className="flex items-center gap-2 mb-6">
               <Store className="text-emerald-500" size={20} />
               <h2 className="text-lg font-bold text-gray-900">Top Performing Stores</h2>
             </div>
             <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={summaryData.stores} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="store" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} tickFormatter={(val) => `₹${val/1000}k`} />
                    <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} formatter={(val) => [`₹${val.toLocaleString('en-IN')}`, 'Profit']} />
                    <Bar dataKey="profit" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={50} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </div>

           <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 lg:col-span-3">
             <div className="flex items-center gap-2 mb-6">
               <ShoppingBag className="text-amber-500" size={20} />
               <h2 className="text-lg font-bold text-gray-900">Most Popular Clothing Items (By Volume)</h2>
             </div>
             <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={summaryData.clothing_perf} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="clothing" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                    <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} formatter={(val) => [`${val.toLocaleString('en-IN')} units`, 'Sold Amount']} />
                    <Bar dataKey="quantity" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={60} />
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </div>
        </div>
        
      </div>
    </div>
  );
};

export default Analytics;
