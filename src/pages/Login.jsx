// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../context/UserContext';

export default function Login() {
  const [taiKhoan, setTaiKhoan] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useUser();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        tai_khoan: taiKhoan,
        mat_khau: matKhau,
      });

      if (response.data.status === 'success') {
        const userData = {
          id: response.data.id,
          quyenHan: response.data.quyenHan,
        };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        navigate('/');
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Lỗi kết nối tới máy chủ.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Đăng nhập</h1>
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <label className="block mb-1">Tài khoản</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            value={taiKhoan}
            onChange={(e) => setTaiKhoan(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Mật khẩu</label>
          <input
            type="password"
            className="w-full border px-3 py-2 rounded"
            value={matKhau}
            onChange={(e) => setMatKhau(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-green-400 text-white py-2 rounded-lg hover:bg-green-500"
        >
          <p style={{ fontFamily: "Menlo, Roboto Mono, monospace", color: "#343434"}}>
            Đăng nhập
          </p>
        </button>
        <p className="mt-4 text-sm text-center">
            Bạn chưa có tài khoản?{" "}
                <a href="/register" className="text-green-500 hover:underline">
                    Đăng ký
                </a>
        </p>


      </form>
      
    </div>
  );
}
