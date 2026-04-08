# Student Performance Analytics - ReactJS Project

## Project Overview
A dynamic, aesthetic ReactJS application crafted for analyzing student marks and attendance using visual charts and detailed reports.

### Technologies Used
- Frontend: React (Vite)
- Routing: React Router v6
- Styling: Tailwind CSS v4
- Charts: Recharts
- PDF Exports: jsPDF & html2canvas
- Icons: Lucide React

## Project Architecture & Structure

```
src/
├── components/
│   ├── AnalyticsChart.jsx     # Recharts integration for Marks and Attendance
│   ├── FilterPanel.jsx        # Search and Performance-tier filtering logic
│   └── StudentTable.jsx       # Custom formatted student data view with sorting 
├── pages/
│   ├── Dashboard.jsx          # Orchestrates FilterPanel, AnalyticsChart, and StudentTable
│   └── Reports.jsx            # Generates PDF exported report and displays Comparison View
├── services/
│   └── api.js                 # Network latency mocked Promisified API data for /students & /analytics
└── App.jsx                    # Routing wrapper containing Nav and Routes
```

## Features Complete 

1. **Dashboard Overview:** Comprehensive view binding filters, charts, and table logic.
2. **Syllabus / Charts Integration:** Recharts integration illustrating score distributions and attendance tracking. 
3. **Filtering & Sorting:** Integrated in FilterPanel, updates real-time analytics. Table headers permit data sorting.
4. **useEffect Integration:** Mock APIs triggered gracefully loading states natively via standard hooks.
5. **PDF Export (Bonus):** Comparison views let you parse up to three students, automatically generating a styled visual PDF using `html2canvas` mapping.
6. **Comparison View:** Toggle selection panel enabling multiple-student analytical comparisons seamlessly.

## Getting Started

First, ensure you have ran:
```bash
npm install
```

Then, execute the development environment:
```bash
npm run dev
```

## Deployment Instructions

For deployment to a platform like Vercel or Netlify:
1. Initialize a GitHub repo and commit the code `git init; git add .; git commit -m "init"`.
2. Push to your GitHub repository.
3. Link your repository from the Vercel/Netlify dashboard, and ensure your build command is `npm run build` and output directory is `dist`.
