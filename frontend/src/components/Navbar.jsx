import { Link, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-4 group">
              <img src="/zudio-logo.png" alt="Zudio" className="h-6 object-contain invert" />
              <span className="text-lg font-bold text-black tracking-widest uppercase">Predict AI</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {token ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="text-sm tracking-wide text-gray-500 hover:text-black font-medium transition-colors uppercase">Predict</Link>
                <Link to="/analytics" className="text-sm tracking-wide text-gray-500 hover:text-black font-medium transition-colors uppercase">Analytics</Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center px-4 py-2 border border-gray-200 text-xs tracking-wider uppercase font-bold rounded-lg text-black bg-white hover:bg-black hover:text-white hover:border-black active:scale-95 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black gap-2 ml-4"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center px-5 py-2 border border-gray-300 text-xs tracking-wider uppercase font-bold rounded-lg text-black bg-transparent hover:bg-gray-50 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center px-5 py-2 border border-transparent text-xs tracking-wider uppercase font-bold rounded-lg text-white bg-black hover:bg-gray-900 transition-all shadow-md hover:shadow-lg"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
