// 1. Check this import line carefully!
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <AuthProvider>
      {/* 2. This must be the BrowserRouter renamed to Router */}
      <Router>
        <div className="min-h-screen bg-slate-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ReportIssue />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;