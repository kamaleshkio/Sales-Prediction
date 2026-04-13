import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Lock, Mail, UserPlus, ArrowRight } from 'lucide-react';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', { email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100">
        <div>
          <div className="w-auto h-10 mx-auto flex justify-center mb-6">
            <img src="/zudio-logo.png" alt="Zudio" className="h-full object-contain invert" />
          </div>
          <h2 className="mt-2 text-center text-2xl font-bold text-gray-900 tracking-tight uppercase">
            Create Account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Join the predictive intelligence platform
          </p>
        </div>
        
        {error && (
          <div className="bg-red-50 border-l-4 border-black p-4 rounded-r-lg">
            <div className="flex text-red-700">
              <p className="text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Email address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-10 sm:text-sm border-gray-300 border-b-2 bg-transparent focus:outline-none focus:border-black py-2 transition-colors rounded-none"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-10 sm:text-sm border-gray-300 border-b-2 bg-transparent focus:outline-none focus:border-black py-2 transition-colors rounded-none"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-10 sm:text-sm border-gray-300 border-b-2 bg-transparent focus:outline-none focus:border-black py-2 transition-colors rounded-none"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold uppercase tracking-wider rounded-lg text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all hover:shadow-xl hover:shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
          >
            {loading ? 'Creating account...' : 'Request Access'}
            <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all absolute right-6" />
          </button>
        </form>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Already have access?{' '}
            <Link to="/login" className="font-bold text-black border-b border-black pb-0.5 hover:text-gray-600 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
