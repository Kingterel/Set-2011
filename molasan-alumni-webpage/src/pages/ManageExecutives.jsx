import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageExecutives = () => {
    const [executives, setExecutives] = useState([]);
    const [newExecutive, setNewExecutive] = useState({ name: "", position: "", bio: "", contact: "", tenure: "" });

    useEffect(() => {
        axios.get("http://localhost:5000/api/executives").then((response) => setExecutives(response.data)).catch((error) => console.error("Error fetching executives:", error));
    }, []);

    const handleChange = (event) => {
        setNewExecutive({ ...newExecutive, [event.target.name]: event.target.value });
    };

    const handleAddExecutive = async () => {
        try {
            const response = await axios.post("http://localhost:5000/api/executives", newExecutive);
            setExecutives([...executives, response.data]);
            setNewExecutive({ name: "", position: "", bio: "", contact: "", tenure: "" });
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteExecutive = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/executives/${id}`);
            setExecutives(executives.filter((exec) => exec._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Manage executives</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
                <input name="name" placeholder="Name" value={newExecutive.name} onChange={handleChange} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
                <input name="position" placeholder="Position" value={newExecutive.position} onChange={handleChange} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
                <input name="tenure" placeholder="Tenure" value={newExecutive.tenure} onChange={handleChange} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
                <input name="contact" placeholder="Contact" value={newExecutive.contact} onChange={handleChange} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
                <textarea name="bio" placeholder="Biography" value={newExecutive.bio} onChange={handleChange} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 md:col-span-2" rows="3" />
                <button onClick={handleAddExecutive} className="rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white md:col-span-2">Add executive</button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {executives.map((exec) => (
                    <div key={exec._id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
                        <p className="text-lg font-semibold text-slate-900">{exec.name}</p>
                        <p className="text-sm font-medium text-emerald-700">{exec.position}</p>
                        <p className="mt-2 text-sm text-slate-600">{exec.bio}</p>
                        <p className="mt-2 text-sm text-slate-600">{exec.contact}</p>
                        <button onClick={() => handleDeleteExecutive(exec._id)} className="mt-4 rounded-full bg-rose-600 px-3 py-2 text-sm font-semibold text-white">Remove</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageExecutives;
