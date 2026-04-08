import React, { useEffect, useState, useRef } from 'react';
import { fetchStudents } from '../services/api';
import { Download, Loader2, GitCompare, Info } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Reports = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const reportRef = useRef(null);
  
  useEffect(() => {
    fetchStudents().then(data => {
      setStudents(data);
      // Automatically select first two for default comparison
      if (data.length >= 2) {
        setSelectedStudentIds([data[0].id, data[1].id]);
      }
      setLoading(false);
    });
  }, []);

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    
    const element = reportRef.current;
    
    try {
      const canvas = await html2canvas(element, { 
        scale: 2,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('student-comparison-report.pdf');
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("Failed to export PDF.");
    }
  };

  const toggleSelection = (id) => {
    if (selectedStudentIds.includes(id)) {
      setSelectedStudentIds(prev => prev.filter(studentId => studentId !== id));
    } else {
      if (selectedStudentIds.length < 3) {
        setSelectedStudentIds(prev => [...prev, id]);
      } else {
        alert("You can compare a maximum of 3 students simultaneously.");
      }
    }
  };

  const selectedStudents = students.filter(s => selectedStudentIds.includes(s.id));
  
  const prepareChartData = () => {
    return selectedStudents.map(student => ({
      name: student.name,
      Math: student.math,
      Science: student.science,
      English: student.english,
    }));
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
        <p className="font-medium animate-pulse">Loading Reports...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Reports & Export</h1>
          <p className="text-slate-500">Generate detailed reports and compare student metrics.</p>
        </div>
        <button 
          onClick={handleExportPDF}
          disabled={selectedStudents.length === 0}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-indigo-500" />
            Comparison Selection
          </h3>
          <p className="text-sm text-slate-500 mb-4">Select up to 3 students to compare their performance.</p>
          
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {students.map(student => (
              <label 
                key={student.id} 
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedStudentIds.includes(student.id) 
                    ? 'border-indigo-500 bg-indigo-50 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  checked={selectedStudentIds.includes(student.id)}
                  onChange={() => toggleSelection(student.id)}
                />
                <span className={`font-medium ${selectedStudentIds.includes(student.id) ? 'text-indigo-900' : 'text-slate-700'}`}>
                  {student.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div 
            ref={reportRef} 
            className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm"
          >
            <div className="text-center border-b border-slate-100 pb-6 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Student Comparison Report</h2>
              <p className="text-slate-500 mt-1">Generated exactly as viewed</p>
            </div>
            
            {selectedStudents.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200 px-4 text-center">
                <Info className="w-10 h-10 mb-3 text-slate-300" />
                <p>No students selected.</p>
                <p className="text-sm">Please select at least one student from the panel.</p>
              </div>
            ) : (
              <>
                <div className="h-80 w-full mb-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={prepareChartData()} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Bar dataKey="Math" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Science" fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="English" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-8">
                  <h3 className="font-bold text-slate-800 mb-4">Detailed Metrics</h3>
                  <div className="overflow-x-auto border rounded-xl border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200 text-left">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Student</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Average Score</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Attendance</th>
                          <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200">
                        {selectedStudents.map(s => {
                          const avg = Math.round((s.math + s.science + s.english) / 3);
                          return (
                            <tr key={s.id}>
                              <td className="px-6 py-4 font-medium text-slate-900">{s.name}</td>
                              <td className="px-6 py-4 text-slate-600">{avg}%</td>
                              <td className="px-6 py-4 text-slate-600">{s.attendance}%</td>
                              <td className="px-6 py-4 text-slate-600">
                                {avg >= 85 ? 'Excellent' : avg >= 70 ? 'Good' : 'Needs Work'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
