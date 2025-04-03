import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import FilterForm from '../components/FilterForm';
import JobList from '../components/JobList';
import axios from '../axiosInstance'; // Phải import
import ChatWidget from '../components/ChatWidget';

export default function Home() {
  const { user } = useUser();
  const [filters, setFilters] = useState(null); // Filter data will be passed here
  const [suggestedJobs, setSuggestedJobs] = useState([]); // mảng job gợi ý

  const handleFilterChange = (filterData) => {
    setFilters(filterData); // Pass filter data to JobList
  };


  // ② Hàm gợi ý việc làm
  const handleSuggestJobs = async () => {
    console.log('👉 handleSuggestJobs được gọi');
    if (!user || !user.id) {
      console.warn('⚠ user.id chưa tồn tại! Hãy đăng nhập');
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/goi-y-viec-lam', {
        id_ungvien: user.id
      });
      
      setSuggestedJobs(response.data);
      console.log('👉 Gợi ý jobs: ', response.data);
    } catch (err) {
      console.error('❌ Lỗi gợi ý:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4">Trang chủ</h1>
      <p>Chào mừng đến với JobFinder!</p>

      {user && (
        <div className="mt-4 text-sm text-gray-500">
          <p><strong>ID người dùng:</strong> {user.id}</p>
          <p><strong>Quyền hạn:</strong> {user.quyenHan}</p>
        </div>
      )}

      <div className="flex space-x-6 mt-8">
        {/* 50% Filter Form */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-4">Bộ lọc công việc</h2>
          <FilterForm
            onFilterChange={handleFilterChange}
            onSuggestJobs={handleSuggestJobs}
          />
        </div>

        {/* 50% Job List */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-4">Danh sách công việc</h2>
          <JobList filters={filters} suggestedJobs={suggestedJobs}  />
        </div>
      </div>
      <ChatWidget />
    </div>
    
  );
}
