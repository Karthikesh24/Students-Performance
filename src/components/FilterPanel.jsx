import React from 'react';
import { Search, Filter } from 'lucide-react';

const FilterPanel = ({ onSearch, onFilterChange }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
      <div className="relative w-full md:w-1/3">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search students..."
          onChange={(e) => onSearch(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 transition-all"
        />
      </div>
      
      <div className="flex gap-4 w-full md:w-auto">
        <div className="relative w-full md:w-48">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-slate-400" />
          </div>
          <select 
            onChange={(e) => onFilterChange(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-slate-50 text-slate-700 appearance-none cursor-pointer"
          >
            <option value="all">All Performance levels</option>
            <option value="high">High (&gt;85%)</option>
            <option value="medium">Medium (70-85%)</option>
            <option value="low">Needs Attention (&lt;70%)</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
