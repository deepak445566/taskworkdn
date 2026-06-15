import { Link } from "react-router-dom";

const Navbar = ({ user, handleLogout }) => {
  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-2 group">
            <svg 
              className="w-8 h-8 text-white transition-transform group-hover:scale-110 duration-300" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h2 className="text-xl font-bold tracking-tight group-hover:opacity-80 transition-opacity">
              Social App
            </h2>
          </Link>

          {/* Right Section */}
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                {/* User Menu - Desktop */}
                <div className="hidden md:flex items-center space-x-4">
                  <div className="flex items-center space-x-3 bg-white/10 px-4 py-2 rounded-full">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <span className="text-black font-semibold text-sm">
                        {user.username?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="font-medium">
                      {user.username}
                    </span>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    Logout
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                  <button
                    onClick={handleLogout}
                    className="bg-white text-black px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-200 transition-all duration-300"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Auth Links - Desktop */}
                <div className="hidden md:flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="px-5 py-2 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                  >
                    Signup
                  </Link>
                </div>

                {/* Auth Links - Mobile */}
                <div className="flex md:hidden space-x-3">
                  <Link
                    to="/login"
                    className="px-3 py-1.5 rounded-full font-semibold text-sm hover:bg-white hover:text-black transition-all duration-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-white text-black px-3 py-1.5 rounded-full font-semibold text-sm hover:bg-gray-200 transition-all duration-300"
                  >
                    Signup
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Optional: Animated bottom border */}
      <div className="h-0.5 bg-gradient-to-r from-white via-gray-500 to-white opacity-20"></div>
    </nav>
  );
};

export default Navbar;