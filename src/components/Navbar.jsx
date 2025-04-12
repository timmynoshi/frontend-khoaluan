// src/components/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* <Link to="/" className="text-xl font-bold text-orange-400 hover:text-orange-600">
        JobFinder
      </Link> */}

      <Link to="/" className="ui-btn">
      <span>
      JobFinder
      </span>
      </Link>



      {user ? (
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500"
            style={{color: "#343434"}}
          >
            <p style={{ fontFamily: "Menlo, Roboto Mono, monospace", fontSize: "17px", color: "#343434"}}>
              {user.id}
            </p>
            
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md z-10">
              <Link
                to="/profile"
                onClick={() => setDropdownOpen(false)}
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Thông tin
              </Link>
              {user.quyenHan === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Quản lý
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link
          to="/login"
          className="px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500"
        >
          <p style={{ fontFamily: "Menlo, Roboto Mono, monospace", color: "#343434"}}>
            Đăng nhập
          </p>
        </Link>
      )}
    </nav>
  );
}