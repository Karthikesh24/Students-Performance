import React, { useEffect, useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import AnalyticsChart from '../components/AnalyticsChart';
import StudentTable from '../components/StudentTable';
import StudentFormModal from '../components/StudentFormModal';
import { fetchStudents, fetchAnalytics, addStudent } from '../services/api';
import { Loader2, Plus } from 'lucide-react';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");

  const loadData = async () => {
    setLoading(true);
    try {
      const [studentData, analyticsData] = await Promise.all([
        fetchStudents(),
        fetchAnalytics()
      ]);
      setStudents(studentData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error("Error loading mock api data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddStudent = async (data) => {
    await addStudent(data);
    setIsModalOpen(false);
    loadData(); // Re-fetch the updated data seamlessly
  };

  const getFilteredStudents = () => {
    return students.filter(student => {
      const avg = (student.math + student.science + student.english) / 3;
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesLevel = true;
      if (levelFilter === 'high') matchesLevel = avg >= 85;
      else if (levelFilter === 'medium') matchesLevel = avg >= 70 && avg < 85;
      else if (levelFilter === 'low') matchesLevel = avg < 70;

      return matchesSearch && matchesLevel;
    });
  };

  const filteredStudents = getFilteredStudents();
  // Filter analytics identically
  const filteredAnalytics = analytics.filter(a => filteredStudents.some(s => s.name === a.name));

  if (loading && students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
        <p className="font-medium animate-pulse">Loading Analytics Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Performance Dashboard</h1>
          <p className="text-slate-500">Analyze student marks and attendance efficiently.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Student
        </button>
      </div>
      
      <FilterPanel 
        onSearch={setSearchQuery} 
        onFilterChange={setLevelFilter} 
      />
      
      {loading ? (
         <div className="flex justify-center items-center h-48">
           <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
         </div>
      ) : (
        <AnalyticsChart data={filteredAnalytics} />
      )}
      
      <div className="mt-8 mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Student Directory</h2>
        <span className="text-sm px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium">
          {filteredStudents.length} Students
        </span>
      </div>
      
      <StudentTable data={filteredStudents} />

      <StudentFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddStudent} 
      />
    </div>
  );
};

export default Dashboard;
