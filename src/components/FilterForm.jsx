import React, { useState, useEffect } from 'react';
import axios from '../axiosInstance';

const FilterForm = ({ onFilterChange }) => {
  const [nganhNghe, setNganhNghe] = useState([]);
  const [chuyenNganh, setChuyenNganh] = useState([]);
  const [viTri, setViTri] = useState([]);
  const [tinhTP, setTinhTP] = useState([]);
  const [quanHuyen, setQuanHuyen] = useState([]);
  const [phuongXa, setPhuongXa] = useState([]);
  const [trinhdo, setTrinhdo] = useState([]);
  const [capbac, setCapbac] = useState([]);
  const [ngoaingu, setNgoaingu] = useState([]);
  const [chuyenmon, setChuyenmon] = useState([]);
  const [kynang, setKynang] = useState([]);
  const [kynangmem, setKynangmem] = useState([]);

  const [filterData, setFilterData] = useState({
    ViTri: '',
    ChuyenNganh: '',
    NganhNghe: '',
    TinhTP: '',
    QuanHuyen: '',
    PhuongXa: '',
    CapBac: '',
    TrinhDo: '',
    ChuyenMon: '',
    NgoaiNgu: '',
    KyNang: '',
    KyNangMem: '',
    MucLuongMin: '',
    MucLuongMax: '',
    DoTuoiMin: '',
    DoTuoiMax: '',
    GioiTinh: '',
    KinhNghiem: ''
  });

  useEffect(() => {
    axios.get('/api/nganhnghe').then(res => setNganhNghe(res.data));
    axios.get('/api/tinhtpp').then(res => setTinhTP(res.data));
    axios.get('/api/trinhdo').then(res => setTrinhdo(res.data));
    axios.get('/api/capbac').then(res => setCapbac(res.data));
    axios.get('/api/ngoaingu').then(res => setNgoaingu(res.data));
    axios.get('/api/chuyenmon').then(res => setChuyenmon(res.data));
    axios.get('/api/kynang').then(res => setKynang(res.data));
    axios.get('/api/kynangmem').then(res => setKynangmem(res.data));
  }, []);

  const handleNganhChange = async (e) => {
    const selectedName = e.target.value;
    setFilterData(prev => ({ ...prev, NganhNghe: selectedName, ChuyenNganh: '', ViTri: '' }));
    const selectedItem = nganhNghe.find(item => item.Ten_NganhNghe === selectedName);
    if (selectedItem) {
      const res = await axios.get(`/api/chuyennganh/${selectedItem.Id_NganhNghe}`);
      setChuyenNganh(res.data);
    }
  };

  const handleChuyenNganhChange = async (e) => {
    const selectedName = e.target.value;
    setFilterData(prev => ({ ...prev, ChuyenNganh: selectedName, ViTri: '' }));
    const selectedItem = chuyenNganh.find(item => item.Ten_ChuyenNganh === selectedName);
    if (selectedItem) {
      const res = await axios.get(`/api/vitri/${selectedItem.Id_ChuyenNganh}`);
      setViTri(res.data);
    }
  };

  const handleTinhTPChange = async (e) => {
    const selectedName = e.target.value;
    setFilterData(prev => ({ ...prev, TinhTP: selectedName, QuanHuyen: '', PhuongXa: '' }));
    const selectedItem = tinhTP.find(item => item.Ten_TinhTP === selectedName);
    if (selectedItem) {
      const res = await axios.get(`/api/quanhuyenn/${selectedItem.Id_TinhTP}`);
      setQuanHuyen(res.data);
    }
  };

  const handleQuanHuyenChange = async (e) => {
    const selectedName = e.target.value;
    setFilterData(prev => ({ ...prev, QuanHuyen: selectedName, PhuongXa: '' }));
    const selectedItem = quanHuyen.find(item => item.Ten_QuanHuyen === selectedName);
    if (selectedItem) {
      const res = await axios.get(`/api/phuongxaa/${selectedItem.Id_QuanHuyen}`);
      setPhuongXa(res.data);
    }
  };

  const handleCheckboxChange = (e, type) => {
    const value = e.target.value;
    const selected = filterData[type] ? filterData[type].split(',') : [];
    const updated = e.target.checked ? [...selected, value] : selected.filter(v => v !== value);
    setFilterData(prev => ({ ...prev, [type]: updated.join(',') }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange({
      ...filterData,
      MucLuongMin: filterData.MucLuongMin ? parseInt(filterData.MucLuongMin) : null,
      MucLuongMax: filterData.MucLuongMax ? parseInt(filterData.MucLuongMax) : null,
      DoTuoiMin: filterData.DoTuoiMin ? parseInt(filterData.DoTuoiMin) : null,
      DoTuoiMax: filterData.DoTuoiMax ? parseInt(filterData.DoTuoiMax) : null,
      KinhNghiem: filterData.KinhNghiem ? parseInt(filterData.KinhNghiem) : null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Ngành nghề - Chuyên ngành */}
      <div className="flex space-x-4">
        <select value={filterData.NganhNghe} onChange={handleNganhChange} className="w-full border px-3 py-2 rounded">
          <option value="">Ngành nghề</option>
          {nganhNghe.map(item => (
            <option key={item.Id_NganhNghe} value={item.Ten_NganhNghe}>{item.Ten_NganhNghe}</option>
          ))}
        </select>
        <select value={filterData.ChuyenNganh} onChange={handleChuyenNganhChange} className="w-full border px-3 py-2 rounded">
          <option value="">Chuyên ngành</option>
          {chuyenNganh.map(item => (
            <option key={item.Id_ChuyenNganh} value={item.Ten_ChuyenNganh}>{item.Ten_ChuyenNganh}</option>
          ))}
        </select>
      </div>

      {/* Vị trí chuyên môn */}
      <select value={filterData.ViTri} onChange={e => setFilterData({ ...filterData, ViTri: e.target.value })} className="w-full border px-3 py-2 rounded">
        <option value="">Vị trí chuyên môn</option>
        {viTri.map(item => (
          <option key={item.Id_ViTri} value={item.Ten_ViTri}>{item.Ten_ViTri}</option>
        ))}
      </select>

      {/* Địa chỉ */}
      <div className="flex space-x-4">
        <select value={filterData.TinhTP} onChange={handleTinhTPChange} className="w-full border px-3 py-2 rounded">
          <option value="">Tỉnh/TP</option>
          {tinhTP.map(item => (
            <option key={item.Id_TinhTP} value={item.Ten_TinhTP}>{item.Ten_TinhTP}</option>
          ))}
        </select>
        <select value={filterData.QuanHuyen} onChange={handleQuanHuyenChange} className="w-full border px-3 py-2 rounded">
          <option value="">Quận/Huyện</option>
          {quanHuyen.map(item => (
            <option key={item.Id_QuanHuyen} value={item.Ten_QuanHuyen}>{item.Ten_QuanHuyen}</option>
          ))}
        </select>
        <select value={filterData.PhuongXa} onChange={e => setFilterData({ ...filterData, PhuongXa: e.target.value })} className="w-full border px-3 py-2 rounded">
          <option value="">Phường/Xã</option>
          {phuongXa.map(item => (
            <option key={item.Id_PhuongXa} value={item.Ten_PhuongXa}>{item.Ten_PhuongXa}</option>
          ))}
        </select>
      </div>
      <div className="flex space-x-4">
        <input type="number" placeholder="Lương tối thiểu" className="w-full border px-3 py-2 rounded"
          value={filterData.MucLuongMin || ''} onChange={e => setFilterData({ ...filterData, MucLuongMin: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Lương tối đa" className="w-full border px-3 py-2 rounded"
          value={filterData.MucLuongMax || ''} onChange={e => setFilterData({ ...filterData, MucLuongMax: parseInt(e.target.value) || null })} />
      </div>

      <div className="flex space-x-4">
        <input type="number" placeholder="Tuổi tối thiểu" className="w-full border px-3 py-2 rounded"
          value={filterData.DoTuoiMin || ''} onChange={e => setFilterData({ ...filterData, DoTuoiMin: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Tuổi tối đa" className="w-full border px-3 py-2 rounded"
          value={filterData.DoTuoiMax || ''} onChange={e => setFilterData({ ...filterData, DoTuoiMax: parseInt(e.target.value) || null })} />
      </div>

      <div className="flex space-x-4">
        <input type="number" placeholder="Kinh nghiệm (năm)" className="w-full border px-3 py-2 rounded"
          value={filterData.KinhNghiem || ''} onChange={e => setFilterData({ ...filterData, KinhNghiem: parseInt(e.target.value) || null })} />
        <select value={filterData.GioiTinh} onChange={e => setFilterData({ ...filterData, GioiTinh: e.target.value })} className="w-full border px-3 py-2 rounded">
          <option value="">Giới tính</option>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>
      </div>
      {/* Chuyên môn */}
      <select value={filterData.ChuyenMon} onChange={e => setFilterData({ ...filterData, ChuyenMon: e.target.value })} className="w-full border px-3 py-2 rounded">
        <option value="">Chuyên môn</option>
        {chuyenmon.map(item => (
          <option key={item.Id_ChuyenMon} value={item.Ten_ChuyenMon}>{item.Ten_ChuyenMon}</option>
        ))}
      </select>

      {/* Trình độ - Cấp bậc - Ngoại ngữ */}
      <div className="flex space-x-4">
        <select value={filterData.TrinhDo} onChange={e => setFilterData({ ...filterData, TrinhDo: e.target.value })} className="w-full border px-3 py-2 rounded">
          <option value="">Trình độ</option>
          {trinhdo.map(item => (
            <option key={item.Id_TrinhDo} value={item.Ten_TrinhDo}>{item.Ten_TrinhDo}</option>
          ))}
        </select>
        <select value={filterData.CapBac} onChange={e => setFilterData({ ...filterData, CapBac: e.target.value })} className="w-full border px-3 py-2 rounded">
          <option value="">Cấp bậc</option>
          {capbac.map(item => (
            <option key={item.Id_CapBac} value={item.Ten_CapBac}>{item.Ten_CapBac}</option>
          ))}
        </select>
        <select value={filterData.NgoaiNgu} onChange={e => setFilterData({ ...filterData, NgoaiNgu: e.target.value })} className="w-full border px-3 py-2 rounded">
          <option value="">Ngoại ngữ</option>
          {ngoaingu.map(item => (
            <option key={item.Id_NgoaiNgu} value={item.Ten_NgoaiNgu}>{item.Ten_NgoaiNgu}</option>
          ))}
        </select>
      </div>

      {/* Kỹ năng chuyên môn */}
      <label className="block mt-2">Kỹ năng:</label>
      <div className="flex flex-wrap gap-3">
        {kynang.map(item => (
          <label key={item.Id_KyNang} className="inline-flex items-center">
            <input
              type="checkbox"
              value={item.Ten_KyNang}
              checked={filterData.KyNang.includes(item.Ten_KyNang)}
              onChange={(e) => handleCheckboxChange(e, 'KyNang')}
              className="mr-1"
            />
            {item.Ten_KyNang}
          </label>
        ))}
      </div>

      {/* Kỹ năng mềm */}
      <label className="block mt-2">Kỹ năng mềm:</label>
      <div className="flex flex-wrap gap-3">
        {kynangmem.map(item => (
          <label key={item.Id_KyNangMem} className="inline-flex items-center">
            <input
              type="checkbox"
              value={item.Ten_KyNangMem}
              checked={filterData.KyNangMem.includes(item.Ten_KyNangMem)}
              onChange={(e) => handleCheckboxChange(e, 'KyNangMem')}
              className="mr-1"
            />
            {item.Ten_KyNangMem}
          </label>
        ))}
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-4">Tìm việc</button>
    </form>
  );
};

export default FilterForm;
