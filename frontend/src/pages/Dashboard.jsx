import { useState } from 'react';
import api from '../services/api';
import { Calculator, Store, Tag, ShoppingBag, Hash, IndianRupee, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    Store: 'Zudio',
    category: 'Men',
    clothing_type: 'T-shirts',
    quantity: 1,
    price: 500,
  });
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'price' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrediction(null);
    try {
      const response = await api.post('/predict/', formData);
      setPrediction(response.data.predicted_sales_profit);
    } catch (err) {
      setError(err.response?.data?.detail || 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-black rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2 uppercase tracking-wide">Sales Profit Predictor</h1>
        <p className="text-gray-400 max-w-2xl text-sm">
          Estimate potential profit based on store, product category, pricing, and volume.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calculator className="text-indigo-600" />
              Input Parameters
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Store */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Store</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Store size={18} />
                    </div>
                    <select
                      name="Store"
                      value={formData.Store}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-xl bg-gray-50/50 hover:bg-white transition-colors border appearance-none"
                    >
                      <option value="Zudio">Zudio</option>
                      <option value="Westside">Westside</option>
                      <option value="Star Bazaar">Star Bazaar</option>
                    </select>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Tag size={18} />
                    </div>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-xl bg-gray-50/50 hover:bg-white transition-colors border appearance-none"
                    >
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Kids">Kids</option>
                    </select>
                  </div>
                </div>

                {/* Clothing Type */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Clothing Type</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <ShoppingBag size={18} />
                    </div>
                    <select
                      name="clothing_type"
                      value={formData.clothing_type}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-xl bg-gray-50/50 hover:bg-white transition-colors border appearance-none"
                    >
                      <option value="T-shirts">T-shirts</option>
                      <option value="Shirts">Shirts</option>
                      <option value="Dresses">Dresses</option>
                      <option value="Skirts">Skirts</option>
                      <option value="Hoodies">Hoodies</option>
                      <option value="Jackets">Jackets</option>
                      <option value="Tops">Tops</option>
                      <option value="Shoes">Shoes</option>
                      <option value="Jeans">Jeans</option>
                      <option value="Pants">Pants</option>
                      <option value="Sweaters">Sweaters</option>
                    </select>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Hash size={18} />
                    </div>
                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-xl bg-gray-50/50 hover:bg-white transition-colors border"
                      required
                    />
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit Price (₹)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <IndianRupee size={18} />
                    </div>
                    <input
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-xl bg-gray-50/50 hover:bg-white transition-colors border"
                      required
                    />
                  </div>
                </div>

              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center py-4 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                       <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full font-bold"></div>
                       Analyzing Data...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <TrendingUp size={18} />
                      Predict Profit
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-full flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
            
            {/* Dynamic Background for result */}
            {prediction !== null && (
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 to-white opacity-50 z-0"></div>
            )}
            
            <div className="relative z-10 w-full flex flex-col items-center text-center">
              {error && (
                <div className="text-red-500 flex flex-col items-center gap-2 mb-4">
                  <AlertCircle size={32} />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              {!prediction && !error && !loading && (
                <div className="text-gray-400 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                    <TrendingUp size={24} className="opacity-50" />
                  </div>
                  <p className="text-sm">Submit the form to see the predicted profit here.</p>
                </div>
              )}

              {prediction !== null && (
                <div className="animate-in zoom-in-95 duration-500 w-full">
                  <p className="text-sm font-semibold text-emerald-600 tracking-wider uppercase mb-2">Estimated Profit</p>
                  <div className="flex items-start justify-center text-gray-900 mb-4">
                    <span className="text-3xl font-bold mt-2 mr-1">₹</span>
                    <span className="text-6xl font-extrabold tracking-tight">
                      {prediction.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100/50 flex flex-col gap-2 mx-auto max-w-[200px]">
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-500">Margin</span>
                       <span className="font-semibold text-emerald-600">
                         {((prediction / (formData.price * formData.quantity)) * 100).toFixed(1)}%
                       </span>
                     </div>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
