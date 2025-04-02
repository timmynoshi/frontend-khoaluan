import React, { useState, useEffect } from 'react';
import axios from 'axios';

const JobList = ({ filters }) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const initialFilter = {
      id_ungvien: "UV01",  // id của ứng viên (có thể lấy từ user)
      ViTri: "",
      ChuyenNganh: "",
      NganhNghe: "",
      PhuongXa: "",
      QuanHuyen: "",
      TinhTP: "",
      CapBac: "",
      TrinhDo: "",
      ChuyenMon: "",
      NgoaiNgu: "",
      KyNang: "",
      KyNangMem: "",
      MucLuongMin: null,
      MucLuongMax: null,
      DoTuoiMin: null,
      DoTuoiMax: null,
      GioiTinh: "",
      KinhNghiem: null,
    };

    // Gửi request với bộ lọc mặc định khi vào trang Home
    axios
      .post('http://localhost:5000/get_jobs', initialFilter)
      .then((response) => setJobs(response.data))
      .catch((error) => console.error('Lỗi khi fetch công việc:', error));
  }, []); // Lần đầu vào trang

  useEffect(() => {
    if (filters) {
      const requestData = {
        id_ungvien: "UV01",  // id của ứng viên (có thể lấy từ user)
        ViTri: filters.ViTri || "",
        ChuyenNganh: filters.ChuyenNganh || "",
        NganhNghe: filters.NganhNghe || "",
        PhuongXa: filters.PhuongXa || "",
        QuanHuyen: filters.QuanHuyen || "",
        TinhTP: filters.TinhTP || "",
        CapBac: filters.CapBac || "",
        TrinhDo: filters.TrinhDo || "",
        ChuyenMon: filters.ChuyenMon || "",
        NgoaiNgu: filters.NgoaiNgu || "",
        KyNang: filters.KyNang || "",
        KyNangMem: filters.KyNangMem || "",
        MucLuongMin: filters.MucLuongMin || null,
        MucLuongMax: filters.MucLuongMax || null,
        DoTuoiMin: filters.DoTuoiMin || null,
        DoTuoiMax: filters.DoTuoiMax || null,
        GioiTinh: filters.GioiTinh || "",
        KinhNghiem: filters.KinhNghiem || null,
      };

      // Gửi request với bộ lọc đã thay đổi
      axios
        .post('http://localhost:5000/get_jobs', requestData)
        .then((response) => setJobs(response.data))
        .catch((error) => console.error('Lỗi khi fetch công việc:', error));
    }
  }, [filters]); // Chạy lại mỗi khi filters thay đổi

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-4">Danh sách công việc</h2>
      <div className="space-y-4">
        {jobs.length === 0 ? (
          <p>Chưa có công việc phù hợp.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.Id_CongViec} className="border p-4 rounded">
              <h3 className="text-xl">{job.Ten_CongViec}</h3>
              <p>{job.Ten_CongTy}</p>
              <p>{job.Ten_ViTri}</p>
              <p>{job.MucLuong_CongViec} VND</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2">
                Xem chi tiết
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobList;
