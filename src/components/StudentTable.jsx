import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';

const StudentTable = ({ data }) => {
  const [sortKey, setSortKey] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const onSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let aVal = a[sortKey];
    let bVal = b[sortKey];
    
    if (typeof aVal === 'string') {
      return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const getSortIcon = (key) => {
    return <ArrowUpDown className={`inline h-4 w-4 ml-1 cursor-pointer hover:text-indigo-600 transition-colors ${sortKey === key ? 'text-indigo-600' : 'text-slate-300'}`} onClick={() => onSort(key)} />;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Student Name {getSortIcon('name')}
              </th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Math {getSortIcon('math')}
              </th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Science {getSortIcon('science')}
              </th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                English {getSortIcon('english')}
              </th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Attendance % {getSortIcon('attendance')}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {sortedData.map((student) => (
              <tr key={student.id} className="hover:bg-indigo-50/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                  {student.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {student.math}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {student.science}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {student.english}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${student.attendance >= 90 ? 'bg-emerald-100 text-emerald-800' : student.attendance >= 75 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
                    {student.attendance}%
                  </span>
                </td>
              </tr>
            ))}
            {sortedData.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                  No student records found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
