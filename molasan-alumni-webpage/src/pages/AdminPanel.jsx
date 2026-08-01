import React, { useState, useEffect, lazy, Suspense } from "react";
import axios from "axios";
import { FaUser, FaMoneyBill, FaCalendarAlt, FaUsersCog } from "react-icons/fa";

const LoanManagement = lazy(() => import("./LoanManagement"));
const EventManagement = lazy(() => import("./EventManagement"));
const ManageExecutives = lazy(() => import("./ManageExecutives"));

const AdminPage = () => {
  const [activities, setActivities] = useState([]);
  const [activeSection, setActiveSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newMember, setNewMember] = useState({
    fullName: "",
    dob: "",
    phone: "",
    email: "",
    occupation: "",
    maritalStatus: "",
    gender: "",
    photo: null,
  });

  useEffect(() => {
    setTimeout(() => {
      setActivities([
        "Jika added a new member",
        "Loan request from Gbuusu approved",
        "New event 'Annual Reunion' posted",
        "Executive role updated for Chewe Blessing",
      ]);
    }, 1000);
  }, []);

  const handleActionClick = (action) => {
    setLoading(true);
    setTimeout(() => {
      setActiveSection(action.toLowerCase().replace("manage ", ""));
      setLoading(false);
    }, 500);
  };

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setNewMember({ ...newMember, [name]: type === "file" ? e.target.files[0] : value });
  };

  const handleRegisterMember = async () => {
    try {
      const memberData = { ...newMember, dob: new Date(newMember.dob) };
      const formData = new FormData();
      Object.keys(memberData).forEach((key) => formData.append(key, memberData[key]));

      await axios.post("http://localhost:5000/api/members", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Member registered successfully!");
      setNewMember({ fullName: "", dob: "", phone: "", email: "", occupation: "", maritalStatus: "", gender: "", photo: null });
    } catch (error) {
      console.error("Error registering member:", error);
      alert("Failed to register member");
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-[0_20px_80px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl md:p-8 lg:p-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Administration</p>
          <h1 className="text-3xl font-black text-slate-900 sm:text-4xl">Admin control center</h1>
          <p className="mt-2 text-slate-600">Manage members, loans, events, and leadership with a cleaner workflow.</p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Manage Members", icon: <FaUser size={24} />, accent: "from-sky-500 to-cyan-600" },
            { title: "Manage Loans", icon: <FaMoneyBill size={24} />, accent: "from-emerald-500 to-green-600" },
            { title: "Manage Events", icon: <FaCalendarAlt size={24} />, accent: "from-amber-500 to-orange-600" },
            { title: "Manage Executives", icon: <FaUsersCog size={24} />, accent: "from-violet-500 to-fuchsia-600" },
          ].map((item) => (
            <button
              key={item.title}
              className="flex items-center justify-between rounded-[1.25rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              onClick={() => handleActionClick(item.title)}
            >
              <span className="text-lg font-semibold text-slate-900">{item.title}</span>
              <div className={`rounded-2xl bg-gradient-to-br ${item.accent} p-3 text-white`}>{item.icon}</div>
            </button>
          ))}
        </div>

        <Suspense fallback={<div className="rounded-[1.25rem] border border-slate-200 bg-white p-6 text-center text-slate-600">Loading section...</div>}>
          {loading && <div className="rounded-[1.25rem] border border-slate-200 bg-white p-6 text-center text-slate-600">Loading...</div>}
          {!loading && activeSection === "members" && (
            <div className="mx-auto max-w-2xl rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">Register new member</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <input type="text" name="fullName" placeholder="Full Name" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" />
                <input type="date" name="dob" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" />
                <input type="tel" name="phone" placeholder="Phone Number" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" />
                <input type="email" name="email" placeholder="Email" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" />

                <select name="occupation" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400">
                  <option value="">Select Occupation</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Teacher">Teacher</option>
                  <option value="Entrepreneur">Entrepreneur</option>
                  <option value="Doctor">Doctor</option>
                  <option value="Administrator">Administrator</option>
                  <option value="Social Worker">Social Worker</option>
                  <option value="Student">Student</option>
                  <option value="Others">Others</option>
                </select>

                <select name="maritalStatus" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400">
                  <option value="">Select Marital Status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>

                <select name="gender" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                <input type="file" name="photo" accept="image/*" onChange={handleInputChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400" />
              </div>

              <button onClick={handleRegisterMember} className="mt-6 w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700">
                Register member
              </button>
            </div>
          )}
          {!loading && activeSection === "loans" && <LoanManagement />}
          {!loading && activeSection === "events" && <EventManagement />}
          {!loading && activeSection === "executives" && <ManageExecutives />}
        </Suspense>

        <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Recent activities</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {activities.length === 0 ? (
              <li className="py-4 text-slate-500">Loading...</li>
            ) : (
              activities.map((activity, index) => (
                <li key={index} className="py-4 text-slate-700">{activity}</li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
