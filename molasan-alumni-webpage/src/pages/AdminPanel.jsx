import React, { useState, useEffect, lazy, Suspense } from "react";
import axios from "axios";
import { FaUser, FaMoneyBill, FaCalendarAlt, FaUsersCog } from "react-icons/fa";

// Lazy loading components to improve performance
const LoanManagement = lazy(() => import("./LoanManagement"));
const MembershipManagement = lazy(() => import("./MembershipManagement"));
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

  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData({ ...formData, [name]: value });
  // };

  const handleFileChange = (e) => {
    setFormData({ ...formData, profilePicture: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      // const response = await axios.post("http://localhost:5000/members", formDataToSend, {
      //   headers: { "Content-Type": "multipart/form-data" },
      // });

      alert("Member Registered Successfully!");
      console.log(response.data);
    } catch (error) {
      console.error("Error registering member:", error.response?.data || error.message);
    }
  };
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
      newMember.dob = new Date(newMember.dob);
      const formData = new FormData();
      Object.keys(newMember).forEach((key) => formData.append(key, newMember[key]));

      const response = await axios.post("http://localhost:5000/api/members", formData, {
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
    <div className="min-h-screen bg-gray-100 p-8 m-20">
      <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Admin Panel</h1>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Manage Members", icon: <FaUser size={30} />, color: "bg-blue-500" },
          { title: "Manage Loans", icon: <FaMoneyBill size={30} />, color: "bg-green-500" },
          { title: "Manage Events", icon: <FaCalendarAlt size={30} />, color: "bg-yellow-500" },
          { title: "Manage Executives", icon: <FaUsersCog size={30} />, color: "bg-red-500" },
        ].map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-6 text-white ${item.color} rounded-lg shadow-md hover:shadow-lg transition-transform transform hover:scale-105 cursor-pointer`}
            onClick={() => handleActionClick(item.title)}
          >
            <span className="text-2xl font-semibold">{item.title}</span>
            {item.icon}
          </div>
        ))}
      </div>

      <Suspense fallback={<p className="text-center text-green-500 font-semibold">Loading...</p>}>
        {loading && <p className="text-center text-green-500 font-semibold">Loading...</p>}
        {!loading && activeSection === "members" && (
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">Register New Member</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="fullName" placeholder="Full Name" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
              <input type="date" name="dob" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
              <input type="tel" name="phone" placeholder="Phone Number" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
              <input type="email" name="email" placeholder="Email" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />

              <select name="occupation" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:outline-none">
                <option value="">Select Occupation</option>
                <option value="Engineer">Engineer</option>
                <option value="Doctor">Doctor</option>
                <option value="Teacher">Teacher</option>
                <option value="Businessperson">Businessperson</option>
                <option value="Student">Student</option>
                <option value="Others">Others</option>
              </select>

              <select name="maritalStatus" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:outline-none">
                <option value="">Select Marital Status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>

              <select name="gender" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:outline-none">
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <input type="file" name="photo" accept="image/*" onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none" />
            </div>

            <button onClick={handleRegisterMember} className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition duration-300">
              Register Member
            </button>
          </div>

        )}
        {!loading && activeSection === "loans" && <LoanManagement />}
        {!loading && activeSection === "events" && <EventManagement />}
        {!loading && activeSection === "executives" && <ManageExecutives />}
      </Suspense>

      {/* Recent Activities Section */}
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Recent Activities</h2>
        <ul className="divide-y divide-gray-200">
          {activities.length === 0 ? (
            <li className="p-4 text-lg text-gray-500">Loading...</li>
          ) : (
            activities.map((activity, index) => (
              <li key={index} className="p-4 text-lg text-gray-700 hover:bg-gray-100 transition cursor-pointer">
                {activity}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminPage;
