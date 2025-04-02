import React, { useState, useEffect } from 'react';
import axios from 'axios';

const JobList = ({ filters }) => {
  const [jobs, setJobs] = useState([]);
  const [expandedJobId, setExpandedJobId] = useState(null);

  useEffect(() => {
    const initialFilter = {
      id_ungvien: "UV01",
      ViTri: "", ChuyenNganh: "", NganhNghe: "",
      PhuongXa: "", QuanHuyen: "", TinhTP: "",
      CapBac: "", TrinhDo: "", ChuyenMon: "", NgoaiNgu: "",
      KyNang: "", KyNangMem: "",
      MucLuongMin: null, MucLuongMax: null,
      DoTuoiMin: null, DoTuoiMax: null,
      GioiTinh: "", KinhNghiem: null,
    };

    axios.post('http://localhost:5000/get_jobs', initialFilter)
      .then((response) => setJobs(response.data))
      .catch((error) => console.error('Lỗi khi fetch công việc:', error));
  }, []);

  useEffect(() => {
    if (filters) {
      const requestData = {
        id_ungvien: "UV01",
        ...filters
      };
      axios.post('http://localhost:5000/get_jobs', requestData)
        .then((response) => setJobs(response.data))
        .catch((error) => console.error('Lỗi khi fetch công việc:', error));
    }
  }, [filters]);

  const toggleExpand = (jobId) => {
    setExpandedJobId(prev => (prev === jobId ? null : jobId));
  };

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-4"></h2>
      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {jobs.length === 0 ? (
          <p>Chưa có công việc phù hợp.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.Id_CongViec} className="border rounded shadow p-4 bg-white">
              <div
                className="cursor-pointer"
                onClick={() => toggleExpand(job.Id_CongViec)}
              >
                <h3 className="text-lg font-semibold text-blue-700">
                  {job.Ten_CongViec} tại {job.Ten_CongTy}
                </h3>
                <p className="text-sm text-gray-600">{job.Ten_ViTri} • {job.MucLuong_CongViec} VND</p>
              </div>

              {expandedJobId === job.Id_CongViec && (
                <div className="mt-3 text-sm text-gray-700 space-y-1">
                  <p><strong>Nhà tuyển dụng:</strong> {job.Ten_NhaTuyenDung}</p>
                  <p><strong>Ngành nghề:</strong> {job.Ten_NganhNghe}</p>
                  <p><strong>Chuyên ngành:</strong> {job.Ten_ChuyenNganh}</p>
                  <p><strong>Trình độ:</strong> {job.Ten_TrinhDo}</p>
                  <p><strong>Cấp bậc:</strong> {job.Ten_CapBac}</p>
                  <p><strong>Chuyên môn:</strong> {job.Ten_ChuyenMon}</p>
                  <p><strong>Ngoại ngữ:</strong> {job.Ten_NgoaiNgu}</p>
                  <p><strong>Địa chỉ:</strong> {job.Ten_PhuongXa}, {job.Ten_QuanHuyen}, {job.Ten_TinhTP}</p>
                  <p><strong>Kỹ năng:</strong></p>
                    <ul className="list-disc list-inside text-gray-600 ml-4">
                      {job.DanhSachKyNang?.split(',').map((k, idx) => (
                        <li key={idx}>{k.trim()}</li>
                      ))}
                    </ul>
                  <p><strong>Kỹ năng mềm:</strong></p>
                  <ul className="list-disc list-inside text-gray-600 ml-4">
                      {job.DanhSachKyNangMem?.split(',').map((k, idx) => (
                        <li key={idx}>{k.trim()}</li>
                      ))}
                    </ul>
                  <p><strong>Kinh nghiệm:</strong> {job.KinhNghiem_CongViec} năm</p>
                  <p><strong>Giới tính yêu cầu:</strong> {job.GioiTinh_CongViec}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobList;
