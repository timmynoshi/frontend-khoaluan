import React, { useState, useEffect } from 'react';
import axios from '../axiosInstance';

const FilterForm = ({ onFilterChange, onSuggestJobs }) => {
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Ngành nghề
      </p>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select className="border p-2 rounded-xl" value={filterData.NganhNghe} onChange={handleNganhChange}>
          <option value="">Ngành nghề</option>
          {nganhNghe.map(item => (
            <option key={item.Id_NganhNghe} value={item.Ten_NganhNghe}>{item.Ten_NganhNghe}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.ChuyenNganh} onChange={handleChuyenNganhChange}>
          <option value="">Chuyên ngành</option>
          {chuyenNganh.map(item => (
            <option key={item.Id_ChuyenNganh} value={item.Ten_ChuyenNganh}>{item.Ten_ChuyenNganh}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.ViTri} onChange={e => setFilterData({ ...filterData, ViTri: e.target.value })}>
          <option value="">Vị trí chuyên môn</option>
          {viTri.map(item => (
            <option key={item.Id_ViTri} value={item.Ten_ViTri}>{item.Ten_ViTri}</option>
          ))}
        </select>
      </div>

      <h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Địa điểm
      </p>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select className="border p-2 rounded-xl" value={filterData.TinhTP} onChange={handleTinhTPChange}>
          <option value="">Tỉnh/TP</option>
          {tinhTP.map(item => (
            <option key={item.Id_TinhTP} value={item.Ten_TinhTP}>{item.Ten_TinhTP}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.QuanHuyen} onChange={handleQuanHuyenChange}>
          <option value="">Quận/Huyện</option>
          {quanHuyen.map(item => (
            <option key={item.Id_QuanHuyen} value={item.Ten_QuanHuyen}>{item.Ten_QuanHuyen}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.PhuongXa} onChange={e => setFilterData({ ...filterData, PhuongXa: e.target.value })}>
          <option value="">Phường/Xã</option>
          {phuongXa.map(item => (
            <option key={item.Id_PhuongXa} value={item.Ten_PhuongXa}>{item.Ten_PhuongXa}</option>
          ))}
        </select>
      </div>

      <h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Thông tin bổ sung
      </p>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <input type="number" placeholder="Lương tối thiểu" className="border p-2 rounded-xl" value={filterData.MucLuongMin || ''} onChange={e => setFilterData({ ...filterData, MucLuongMin: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Lương tối đa" className="border p-2 rounded-xl" value={filterData.MucLuongMax || ''} onChange={e => setFilterData({ ...filterData, MucLuongMax: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Tuổi tối thiểu" className="border p-2 rounded-xl" value={filterData.DoTuoiMin || ''} onChange={e => setFilterData({ ...filterData, DoTuoiMin: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Tuổi tối đa" className="border p-2 rounded-xl" value={filterData.DoTuoiMax || ''} onChange={e => setFilterData({ ...filterData, DoTuoiMax: parseInt(e.target.value) || null })} />
        <input type="number" placeholder="Kinh nghiệm (năm)" className="border p-2 rounded-xl" value={filterData.KinhNghiem || ''} onChange={e => setFilterData({ ...filterData, KinhNghiem: parseInt(e.target.value) || null })} />
        <select className="border p-2 rounded-xl" value={filterData.GioiTinh} onChange={e => setFilterData({ ...filterData, GioiTinh: e.target.value })}>
          <option value="">Giới tính</option>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>
      </div>

      <h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Học vấn & Ngôn ngữ
      </p>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select className="border p-2 rounded-xl" value={filterData.TrinhDo} onChange={e => setFilterData({ ...filterData, TrinhDo: e.target.value })}>
          <option value="">Trình độ</option>
          {trinhdo.map(item => (
            <option key={item.Id_TrinhDo} value={item.Ten_TrinhDo}>{item.Ten_TrinhDo}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.CapBac} onChange={e => setFilterData({ ...filterData, CapBac: e.target.value })}>
          <option value="">Cấp bậc</option>
          {capbac.map(item => (
            <option key={item.Id_CapBac} value={item.Ten_CapBac}>{item.Ten_CapBac}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.NgoaiNgu} onChange={e => setFilterData({ ...filterData, NgoaiNgu: e.target.value })}>
          <option value="">Ngoại ngữ</option>
          {ngoaingu.map(item => (
            <option key={item.Id_NgoaiNgu} value={item.Ten_NgoaiNgu}>{item.Ten_NgoaiNgu}</option>
          ))}
        </select>
        <select className="border p-2 rounded-xl" value={filterData.ChuyenMon} onChange={e => setFilterData({ ...filterData, ChuyenMon: e.target.value })}>
        <option value="">Chuyên môn</option>
        {chuyenmon.map(item => (
          <option key={item.Id_ChuyenMon} value={item.Ten_ChuyenMon}>{item.Ten_ChuyenMon}</option>
        ))}
      </select>
      </div>

      {/* <div className="mt-6">
        <h2 className="font-bold text-lg text-blue-700">Kỹ năng chuyên môn</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
          {kynang.map(item => (
            <label key={item.Id_KyNang} className="inline-flex items-center">
              <input type="checkbox" value={item.Ten_KyNang} checked={filterData.KyNang.includes(item.Ten_KyNang)} onChange={(e) => handleCheckboxChange(e, 'KyNang')} className="mr-2" />
              {item.Ten_KyNang}
            </label>
          ))}
        </div>
      </div> */}

      {/* <div className="mt-4">
        <h2 className="font-bold text-lg text-blue-700">Kỹ năng mềm</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
          {kynangmem.map(item => (
            <label key={item.Id_KyNangMem} className="inline-flex items-center">
              <input type="checkbox" value={item.Ten_KyNangMem} checked={filterData.KyNangMem.includes(item.Ten_KyNangMem)} onChange={(e) => handleCheckboxChange(e, 'KyNangMem')} className="mr-2" />
              {item.Ten_KyNangMem}
            </label>
          ))}
        </div>
      </div> */}



<div className="mt-4">
<h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Kỹ năng chuyên môn
      </p>
      </h2>

  <div
    className="max-h-50 overflow-y-auto rounded-xl shadow-sm p-4 bg-white grid grid-cols-2 gap-x-4 gap-y-2"
    id="checklist"
  >
    {kynang.map((item, idx) => (
      <div key={item.Id_KyNang} className="flex items-center">
        <input
          id={`kynang-${idx}`}
          type="checkbox"
          value={item.Ten_KyNang}
          checked={filterData.KyNang.includes(item.Ten_KyNang)}
          onChange={(e) => handleCheckboxChange(e, 'KyNang')}
        />
        <label htmlFor={`kynang-${idx}`} className="ml-2">
          {item.Ten_KyNang}
        </label>
      </div>
    ))}
  </div>
</div>



<div className="mt-4">
<h2 className="font-bold text-lg text-orange-400"><p style={{ fontFamily: "Menlo, Roboto Mono, monospace" ,fontSize: "18px"}}>
        Kỹ năng mềm
      </p>
      </h2>

  <div
    className="max-h-50 overflow-y-auto rounded-xl shadow-sm p-4 bg-white grid grid-cols-2 gap-x-4 gap-y-2"
    id="checklist"
  >
    {kynangmem.map((item, idx) => (
      <div key={item.Id_KyNangMem} className="flex items-center">
        <input
          id={`kynangmem-${idx}`}
          type="checkbox"
          value={item.Ten_KyNangMem}
          checked={filterData.KyNangMem.includes(item.Ten_KyNangMem)}
          onChange={(e) => handleCheckboxChange(e, 'KyNangMem')}
        />
        <label htmlFor={`kynangmem-${idx}`} className="ml-2">
          {item.Ten_KyNangMem}
        </label>
      </div>
    ))}
  </div>
</div>












      <div className="flex gap-4 mt-6">
      {/* <button
        type="submit"
        className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold mr-4"
      >
        Tìm việc
      </button> */}




      <button
        type="submit"
        className="buttonsiu mr-2 mt-2 flex-1 p-1"
      >
        <span><p style={{ fontFamily: "Menlo, Roboto Mono, monospace", fontSize: "18px"}}>
        Tìm việc
      </p></span>
      </button>


      
      {/* <button
        type="button"
        onClick={() => {
          console.log("👉 Nút gợi ý được bấm");
          if(onSuggestJobs) onSuggestJobs();
        }}
        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 font-semibold"
      >
        Gợi ý việc làm
      </button> */}


      <button 
      class="buttonsiu ml-2 mt-2 flex-1 p-1" 
      type="button"
        onClick={() => {
          console.log("👉 Nút gợi ý được bấm");
          if(onSuggestJobs) onSuggestJobs();
        }}><span><p style={{ fontFamily: "Menlo, Roboto Mono, monospace", fontSize: "18px"}}>
        Gợi ý việc làm
      </p></span></button>

    </div>
    </form>
  );
};

export default FilterForm;
