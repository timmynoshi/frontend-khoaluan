import { useEffect, useState } from 'react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const { user } = useUser();
  const navigate = useNavigate();

  // Ứng viên
  const [ungViens, setUngViens] = useState([]);
  const [uvFormData, setUvFormData] = useState({
    id: '', ten: '', gioiTinh: '', sdt: '', email: '', diaChi: ''
  });
  const [showUvForm, setShowUvForm] = useState(false);
  const [isEditUV, setIsEditUV] = useState(false);

  // Địa chỉ (ứng viên)
  const [tinhs, setTinhs] = useState([]);
  const [quans, setQuans] = useState([]);
  const [phuongs, setPhuongs] = useState([]);
  const [selectedTinh, setSelectedTinh] = useState('');
  const [selectedQuan, setSelectedQuan] = useState('');
  const [selectedPhuong, setSelectedPhuong] = useState('');

  // Công ty
  const [congTys, setCongTys] = useState([]);
  const [ctFormData, setCtFormData] = useState({
    id: '', ten: '', sdt: '', diaChi: '', email: '', maSoThue: ''
  });
  const [showCtForm, setShowCtForm] = useState(false);
  const [isEditCT, setIsEditCT] = useState(false);

  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user || user.quyenHan !== 'admin') {
      navigate('/');
      return;
    }
    fetchUVs();
    fetchCTs();
  }, [user]);

  const fetchUVs = () => {
    fetch('http://localhost:5000/api/ungvien')
      .then(res => res.json()).then(setUngViens);
  };

  const fetchCTs = () => {
    fetch('http://localhost:5000/api/congty')
      .then(res => res.json()).then(setCongTys);
  };
  // ==== ỨNG VIÊN ====
  const handleDeleteUV = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xoá ứng viên này?')) return;
    const res = await fetch(`http://localhost:5000/api/ungvien/${id}`, { method: 'DELETE' });
    const result = await res.json();
    if (result.status === 'success') {
      setMessage('🗑️ Đã xoá ứng viên.');
      fetchUVs();
    } else {
      setMessage(`❌ ${result.message}`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const openUvForm = (uv = null) => {
    setIsEditUV(!!uv);
    setUvFormData(uv ? { ...uv } : {
      id: '', ten: '', gioiTinh: '', sdt: '', email: '', diaChi: ''
    });
    setShowUvForm(true);
  };

  // ==== CÔNG TY ====
  const handleDeleteCT = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xoá công ty này?')) return;
    const res = await fetch(`http://localhost:5000/api/congty/${id}`, { method: 'DELETE' });
    const result = await res.json();
    if (result.status === 'success') {
      setMessage('🗑️ Đã xoá công ty.');
      fetchCTs();
    } else {
      setMessage(`❌ ${result.message}`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const openCtForm = (ct = null) => {
    setIsEditCT(!!ct);
    setCtFormData(ct ? { ...ct } : {
      id: '', ten: '', sdt: '', diaChi: '', email: '', maSoThue: ''
    });
    setShowCtForm(true);
  };
  // === SUBMIT ỨNG VIÊN ===
  const handleSubmitUV = async () => {
    const url = isEditUV
      ? `http://localhost:5000/api/ungvien/${uvFormData.id}`
      : 'http://localhost:5000/api/ungvien';
    const method = isEditUV ? 'PUT' : 'POST';
    const body = {
      ...uvFormData,
      diaChi: selectedPhuong
    };

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const result = await res.json();
    if (result.status === 'success') {
      setMessage(isEditUV ? '✅ Cập nhật ứng viên.' : '✅ Thêm ứng viên.');
      setShowUvForm(false);
      fetchUVs();
    } else {
      setMessage(`❌ ${result.message}`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  // === SUBMIT CÔNG TY ===
  const handleSubmitCT = async () => {
    const url = isEditCT
      ? `http://localhost:5000/api/congty/${ctFormData.id}`
      : 'http://localhost:5000/api/congty';
    const method = isEditCT ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ctFormData)
    });

    const result = await res.json();
    if (result.status === 'success') {
      setMessage(isEditCT ? '✅ Cập nhật công ty.' : '✅ Thêm công ty.');
      setShowCtForm(false);
      fetchCTs();
    } else {
      setMessage(`❌ ${result.message}`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  // === LOAD ĐỊA CHỈ khi mở form sửa ứng viên ===
  useEffect(() => {
    if (showUvForm) {
      fetch('http://localhost:5000/api/tinhtp')
        .then(res => res.json())
        .then(setTinhs);

      if (isEditUV && uvFormData.diaChi) {
        fetch(`http://localhost:5000/api/phuongxa/${uvFormData.diaChi}/full`)
          .then(res => res.json())
          .then(async (d) => {
            setSelectedTinh(d.idTinh);
            setSelectedQuan(d.idQuan);
            setSelectedPhuong(d.idPhuong);

            const q = await fetch(`http://localhost:5000/api/quanhuyen/${d.idTinh}`);
            setQuans(await q.json());
            const p = await fetch(`http://localhost:5000/api/phuongxa/${d.idQuan}`);
            setPhuongs(await p.json());
          });
      }
    }
  }, [showUvForm]);

  useEffect(() => {
    if (selectedTinh) {
      fetch(`http://localhost:5000/api/quanhuyen/${selectedTinh}`)
        .then(res => res.json())
        .then(setQuans);
      setSelectedQuan('');
      setSelectedPhuong('');
      setPhuongs([]);
    }
  }, [selectedTinh]);

  useEffect(() => {
    if (selectedQuan) {
      fetch(`http://localhost:5000/api/phuongxa/${selectedQuan}`)
        .then(res => res.json())
        .then(setPhuongs);
      setSelectedPhuong('');
    }
  }, [selectedQuan]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Hệ thống</h1>

      {message && <div className="mb-4 text-sm text-red-500">{message}</div>}

      {/* ==== ỨNG VIÊN ==== */}
      <h2 className="text-xl font-semibold mb-2">📌 Danh sách Ứng viên</h2>
      <button
        onClick={() => openUvForm()}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        ➕ Thêm ứng viên
      </button>

      <table className="w-full table-auto border border-gray-300 text-left mb-10">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Họ tên</th>
            <th className="border px-4 py-2">Giới tính</th>
            <th className="border px-4 py-2">SĐT</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {ungViens.map((uv) => (
            <tr key={uv.id}>
              <td className="border px-4 py-2">{uv.id}</td>
              <td className="border px-4 py-2">{uv.ten}</td>
              <td className="border px-4 py-2">{uv.gioiTinh}</td>
              <td className="border px-4 py-2">{uv.sdt}</td>
              <td className="border px-4 py-2">{uv.email}</td>
              <td className="border px-4 py-2 space-x-2">
                <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  onClick={() => openUvForm(uv)}>✏️ Sửa</button>
                <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => handleDeleteUV(uv.id)}>🗑️ Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ==== CÔNG TY ==== */}
      <h2 className="text-xl font-semibold mb-2">🏢 Danh sách Công ty</h2>
      <button
        onClick={() => openCtForm()}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        ➕ Thêm công ty
      </button>

      <table className="w-full table-auto border border-gray-300 text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Tên</th>
            <th className="border px-4 py-2">SĐT</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Mã số thuế</th>
            <th className="border px-4 py-2">Địa chỉ</th>
            <th className="border px-4 py-2">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {congTys.map((ct) => (
            <tr key={ct.id}>
              <td className="border px-4 py-2">{ct.id}</td>
              <td className="border px-4 py-2">{ct.ten}</td>
              <td className="border px-4 py-2">{ct.sdt}</td>
              <td className="border px-4 py-2">{ct.email}</td>
              <td className="border px-4 py-2">{ct.maSoThue}</td>
              <td className="border px-4 py-2">{ct.diaChi}</td>
              <td className="border px-4 py-2 space-x-2">
                <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  onClick={() => openCtForm(ct)}>✏️ Sửa</button>
                <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => handleDeleteCT(ct.id)}>🗑️ Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* === FORM ỨNG VIÊN === */}
      {showUvForm && (
        <div className="fixed inset-0 bg-white bg-opacity-80 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-xl">
            <h2 className="text-xl font-bold mb-4">{isEditUV ? 'Sửa' : 'Thêm'} ứng viên</h2>

            {!isEditUV && (
              <input className="mb-2 w-full border px-3 py-2 rounded"
                placeholder="ID Ứng viên"
                value={uvFormData.id}
                onChange={(e) => setUvFormData({ ...uvFormData, id: e.target.value })}
              />
            )}
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Tên"
              value={uvFormData.ten}
              onChange={(e) => setUvFormData({ ...uvFormData, ten: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Giới tính"
              value={uvFormData.gioiTinh}
              onChange={(e) => setUvFormData({ ...uvFormData, gioiTinh: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="SĐT"
              value={uvFormData.sdt}
              onChange={(e) => setUvFormData({ ...uvFormData, sdt: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Email"
              value={uvFormData.email}
              onChange={(e) => setUvFormData({ ...uvFormData, email: e.target.value })}
            />

            {/* 3 listbox tỉnh → quận → phường */}
            <select className="mb-2 w-full border px-3 py-2 rounded"
              value={selectedTinh}
              onChange={(e) => setSelectedTinh(e.target.value)}
            >
              <option value="">-- Chọn Tỉnh/TP --</option>
              {tinhs.map(t => <option key={t.id} value={t.id}>{t.ten}</option>)}
            </select>

            <select className="mb-2 w-full border px-3 py-2 rounded"
              value={selectedQuan}
              onChange={(e) => setSelectedQuan(e.target.value)}
              disabled={!selectedTinh}
            >
              <option value="">-- Chọn Quận/Huyện --</option>
              {quans.map(q => <option key={q.id} value={q.id}>{q.ten}</option>)}
            </select>

            <select className="mb-4 w-full border px-3 py-2 rounded"
              value={selectedPhuong}
              onChange={(e) => setSelectedPhuong(e.target.value)}
              disabled={!selectedQuan}
            >
              <option value="">-- Chọn Phường/Xã --</option>
              {phuongs.map(p => <option key={p.id} value={p.id}>{p.ten}</option>)}
            </select>

            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                onClick={() => setShowUvForm(false)}>✖ Hủy</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handleSubmitUV}>💾 Lưu</button>
            </div>
          </div>
        </div>
      )}

      {/* === FORM CÔNG TY === */}
      {showCtForm && (
        <div className="fixed inset-0 bg-white bg-opacity-80 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-xl">
            <h2 className="text-xl font-bold mb-4">{isEditCT ? 'Sửa' : 'Thêm'} công ty</h2>

            {!isEditCT && (
              <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="ID Công ty"
                value={ctFormData.id}
                onChange={(e) => setCtFormData({ ...ctFormData, id: e.target.value })}
              />
            )}
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Tên công ty"
              value={ctFormData.ten}
              onChange={(e) => setCtFormData({ ...ctFormData, ten: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="SĐT"
              value={ctFormData.sdt}
              onChange={(e) => setCtFormData({ ...ctFormData, sdt: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Email"
              value={ctFormData.email}
              onChange={(e) => setCtFormData({ ...ctFormData, email: e.target.value })}
            />
            <input className="mb-2 w-full border px-3 py-2 rounded" placeholder="Mã số thuế"
              value={ctFormData.maSoThue}
              onChange={(e) => setCtFormData({ ...ctFormData, maSoThue: e.target.value })}
            />
            <input className="mb-4 w-full border px-3 py-2 rounded" placeholder="Địa chỉ"
              value={ctFormData.diaChi}
              onChange={(e) => setCtFormData({ ...ctFormData, diaChi: e.target.value })}
            />

            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                onClick={() => setShowCtForm(false)}>✖ Hủy</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={handleSubmitCT}>💾 Lưu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
