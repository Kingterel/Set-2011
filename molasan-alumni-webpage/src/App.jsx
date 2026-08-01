import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";
import LoansPage from "./pages/LoansPage";
import ExcoPage from "./pages/ExcoPage";
import FinancialReports from "./pages/FinancialReports";
import AdminPanel from "./pages/AdminPanel";
import MembershipPage from "./pages/MembershipPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  const [members, setMembers] = useState([]);

  return (
    <Router>
      <div className="min-h-screen bg-transparent text-slate-800">
        <Navbar />
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/loans" element={<LoansPage />} />
            <Route path="/exco" element={<ExcoPage />} />
            <Route path="/financial-reports" element={<FinancialReports />} />
            <Route path="/admin" element={<AdminPanel setMembers={setMembers} />} />
            <Route path="/members" element={<MembershipPage members={members} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
