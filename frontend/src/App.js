
import './App.css';
import AddCSV from './components/AddCSV';
import AdminDashboard from './components/AdminDashboard';
import UploadedFilesList from './components/UploadedFilesList';
import Foodcourt from './components/Foodcourt';
import Outletlist from './components/Outletlist';
import SummaryByDate from './components/SummaryByDate';
import WaiterListPage from './components/WaiterListPage';
import Sidebar from './components/Sidebar';
import { useState } from 'react';


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  return (
    <Router>
      <div className="App" style={{ display: 'flex' }}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
        <div>
          <Routes>
            <Route path="/add" element={<AddCSV />} />
            <Route path="/files" element={<UploadedFilesList />} />
            <Route path="/food" element={<Foodcourt />} /> 
            <Route path="/outlet" element={<Outletlist />} />
            <Route path="/" element={<SummaryByDate />} />
            <Route path="/waiter" element={<WaiterListPage />} />    
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
