import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: '',
    ten: '',
    gioiTinh: '',
    sdt: '',
    email: '',
    taiKhoan: '',
    matKhau: '',
    diaChi: '',
  });

  const [message, setMessage] = useState('');

  // Địa chỉ: tỉnh → quận → phường
  const [tinhs, setTinhs] = useState([]);
  const [quans, setQuans] = useState([]);
  const [phuongs, setPhuongs] = useState([]);
  const [selectedTinh, setSelectedTinh] = useState('');
  const [selectedQuan, setSelectedQuan] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/tinhtp')
      .then(res => res.json()).then(setTinhs);
  }, []);

  useEffect(() => {
    if (selectedTinh) {
      fetch(`http://localhost:5000/api/quanhuyen/${selectedTinh}`)
        .then(res => res.json()).then(setQuans);
      setPhuongs([]);
      setSelectedQuan('');
      setForm({ ...form, diaChi: '' });
    }
  }, [selectedTinh]);

  useEffect(() => {
    if (selectedQuan) {
      fetch(`http://localhost:5000/api/phuongxa/${selectedQuan}`)
        .then(res => res.json()).then(setPhuongs);
    }
  }, [selectedQuan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const res = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form })
    });

    const result = await res.json();

    if (result.status === 'success') {
      setMessage('✅ Đăng ký thành công! Đang chuyển hướng...');
      setTimeout(() => navigate('/login'), 1500);
    } else {
      setMessage(`❌ ${result.message}`);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Đăng ký tài khoản</h1>
      <form onSubmit={handleSubmit}>
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="ID Ứng viên"
          value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} />
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Tên"
          value={form.ten} onChange={(e) => setForm({ ...form, ten: e.target.value })} />
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Giới tính"
          value={form.gioiTinh} onChange={(e) => setForm({ ...form, gioiTinh: e.target.value })} />
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="SĐT"
          value={form.sdt} onChange={(e) => setForm({ ...form, sdt: e.target.value })} />
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Tài khoản"
          value={form.taiKhoan} onChange={(e) => setForm({ ...form, taiKhoan: e.target.value })} />
        <input type="password" className="mb-2 w-full border px-3 py-2 rounded" placeholder="Mật khẩu"
          value={form.matKhau} onChange={(e) => setForm({ ...form, matKhau: e.target.value })} />

        {/* 3 listbox địa chỉ */}
        <select className="mb-2 w-full border px-3 py-2 rounded" value={selectedTinh}
          onChange={(e) => setSelectedTinh(e.target.value)}>
          <option value="">-- Chọn Tỉnh/TP --</option>
          {tinhs.map(t => <option key={t.id} value={t.id}>{t.ten}</option>)}
        </select>

        <select className="mb-2 w-full border px-3 py-2 rounded" value={selectedQuan}
          onChange={(e) => setSelectedQuan(e.target.value)} disabled={!selectedTinh}>
          <option value="">-- Chọn Quận/Huyện --</option>
          {quans.map(q => <option key={q.id} value={q.id}>{q.ten}</option>)}
        </select>

        <select className="mb-4 w-full border px-3 py-2 rounded" value={form.diaChi}
          onChange={(e) => setForm({ ...form, diaChi: e.target.value })} disabled={!selectedQuan}>
          <option value="">-- Chọn Phường/Xã --</option>
          {phuongs.map(p => <option key={p.id} value={p.id}>{p.ten}</option>)}
        </select>

        {message && <p className="text-sm text-red-500 mb-2">{message}</p>}

        <button className="w-full bg-green-400 text-white py-2 rounded hover:bg-green-500">
        <p style={{ fontFamily: "Menlo, Roboto Mono, monospace", color: "#343434"}}>
            Đăng ký
          </p>
        </button>
      </form>
    </div>
  );
}
