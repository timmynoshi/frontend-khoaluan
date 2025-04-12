// src/pages/Profile.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useUser } from '../context/UserContext';

export default function Profile() {
  const { user } = useUser();
  const [info, setInfo] = useState(null);
  const [error, setError] = useState('');
  const [showEdit, setShowEdit] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [formData, setFormData] = useState({ ten: '', gioiTinh: '', sdt: '', email: '' });
  const [tinhList, setTinhList] = useState([]);
  const [quanList, setQuanList] = useState([]);
  const [phuongList, setPhuongList] = useState([]);
  const [selectedTinh, setSelectedTinh] = useState('');
  const [selectedQuan, setSelectedQuan] = useState('');
  const [selectedPhuong, setSelectedPhuong] = useState('');

  useEffect(() => {
    if (!user) return;
    axios.get(`http://localhost:5000/api/ungvien/${user.id}`)
      .then(res => {
        if (res.data.error) {
          setError(res.data.error);
        } else {
          setInfo(res.data);
        }
      })
      .catch(() => setError('Lỗi kết nối với máy chủ.'));
  }, [user]);

  useEffect(() => {
    if (showEdit && info) {
      setFormData({
        ten: info.ten,
        gioiTinh: info.gioiTinh,
        sdt: info.sdt,
        email: info.email
      });
      axios.get('http://localhost:5000/api/tinhtp').then(res => setTinhList(res.data));
    }
  }, [showEdit, info]);

  useEffect(() => {
    if (selectedTinh) {
      axios.get(`http://localhost:5000/api/quanhuyen/${selectedTinh}`).then(res => setQuanList(res.data));
    }
  }, [selectedTinh]);

  useEffect(() => {
    if (selectedQuan) {
      axios.get(`http://localhost:5000/api/phuongxa/${selectedQuan}`).then(res => setPhuongList(res.data));
    }
  }, [selectedQuan]);

  const handleSave = async () => {
    try {
      const payload = {
        ...formData,
        diaChi: selectedPhuong
      };
      const res = await axios.put(`http://localhost:5000/api/ungvien/${user.id}`, payload);
      if (res.data.status === 'success') {
        setSuccessMsg('✅ Cập nhật thành công.');
        setShowEdit(false);
        setTimeout(() => window.location.reload(), 1000);
      } else {
        alert('Lỗi: ' + res.data.message);
      }
    } catch {
      alert('Lỗi khi gửi dữ liệu');
    }
  };

  if (!user) return <p className="p-6">Vui lòng đăng nhập để xem thông tin.</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;
  if (!info) return <p className="p-6">Đang tải thông tin...</p>;

  return (
    <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded shadow relative">
      <h1 className="text-2xl font-bold mb-4">Thông tin ứng viên</h1>
      {successMsg && <p className="text-green-600 mb-4">{successMsg}</p>}

      <p><strong>Họ tên:</strong> {info.ten}</p>
      <p><strong>Giới tính:</strong> {info.gioiTinh}</p>
      <p><strong>Số điện thoại:</strong> {info.sdt}</p>
      <p><strong>Email:</strong> {info.email}</p>
      <p><strong>Địa chỉ:</strong> {info.diaChi.phuong}, {info.diaChi.quan}, {info.diaChi.tinh}</p>

      <button
        className="mt-4 px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500"
        onClick={() => setShowEdit(true)}
      >
        <p style={{ fontFamily: "Menlo, Roboto Mono, monospace", color: "#343434"}}>
            Sửa thông tin
          </p>
      </button>

      {showEdit && (
        <div className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-xl relative">
            <h2 className="text-xl font-bold mb-4">Chỉnh sửa thông tin</h2>
            <div className="space-y-4">
              <input type="text" className="w-full border px-3 py-2 rounded" placeholder="Họ tên"
                     value={formData.ten} onChange={e => setFormData({ ...formData, ten: e.target.value })} />
              <input type="text" className="w-full border px-3 py-2 rounded" placeholder="Giới tính"
                     value={formData.gioiTinh} onChange={e => setFormData({ ...formData, gioiTinh: e.target.value })} />
              <input type="text" className="w-full border px-3 py-2 rounded" placeholder="Số điện thoại"
                     value={formData.sdt} onChange={e => setFormData({ ...formData, sdt: e.target.value })} />
              <input type="email" className="w-full border px-3 py-2 rounded" placeholder="Email"
                     value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <select className="border px-2 py-2 rounded" onChange={e => setSelectedTinh(e.target.value)} defaultValue="">
                  <option value="">Chọn Tỉnh/TP</option>
                  {tinhList.map(t => <option key={t.id} value={t.id}>{t.ten}</option>)}
                </select>
                <select className="border px-2 py-2 rounded" onChange={e => setSelectedQuan(e.target.value)} defaultValue="">
                  <option value="">Chọn Quận/Huyện</option>
                  {quanList.map(q => <option key={q.id} value={q.id}>{q.ten}</option>)}
                </select>
                <select className="border px-2 py-2 rounded" onChange={e => setSelectedPhuong(e.target.value)} defaultValue="">
                  <option value="">Chọn Phường/Xã</option>
                  {phuongList.map(p => <option key={p.id} value={p.id}>{p.ten}</option>)}
                </select>
              </div>

              <div className="flex justify-end gap-2">
                <button onClick={() => setShowEdit(false)} className="px-4 py-2 border rounded"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace"}}>
            Hủy
          </p></button>
                <button onClick={handleSave} className="px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace", color: "#343434"}}>
            Lưu
          </p></button>
              </div>
            </div>
            <button
              onClick={() => setShowEdit(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
            >✖</button>
          </div>
        </div>
      )}
    </div>
  );
}