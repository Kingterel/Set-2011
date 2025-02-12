import React, { useState, useEffect } from "react";

const ManageExecutives = () => {
    const [executives, setExecutives] = useState([]);
    const [newExecutive, setNewExecutive] = useState({ name: "", position: "", tenure: "" });

    useEffect(() => {
        fetch("http://localhost:5000/executives")
            .then((res) => res.json())
            .then((data) => setExecutives(data))
            .catch((err) => console.error("Error fetching executives:", err));
    }, []);

    const handleChange = (e) => {
        setNewExecutive({ ...newExecutive, [e.target.name]: e.target.value });
    };

    const handleAddExecutive = () => {
        fetch("http://localhost:5000/executives", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newExecutive),
        })
            .then((res) => res.json())
            .then((data) => setExecutives([...executives, data]))
            .catch((err) => console.error("Error adding executive:", err));
    };

    const handleDeleteExecutive = (id) => {
        fetch(`http://localhost:5000/executives/${id}`, { method: "DELETE" })
            .then(() => setExecutives(executives.filter((exec) => exec.id !== id)))
            .catch((err) => console.error("Error deleting executive:", err));
    };

    return (
        <div className="p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Manage Executives</h2>

            <div className="mb-4">
                <input type="text" name="name" placeholder="Name" value={newExecutive.name} onChange={handleChange} className="p-2 border rounded mr-2" />
                <input type="text" name="position" placeholder="Position" value={newExecutive.position} onChange={handleChange} className="p-2 border rounded mr-2" />
                <input type="text" name="tenure" placeholder="Tenure" value={newExecutive.tenure} onChange={handleChange} className="p-2 border rounded mr-2" />
                <button onClick={handleAddExecutive} className="bg-green-500 text-white px-4 py-2 rounded">Add Executive</button>
            </div>

            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Position</th>
                        <th className="p-2 border">Tenure</th>
                        <th className="p-2 border">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {executives.map((exec) => (
                        <tr key={exec.id} className="text-center">
                            <td className="p-2 border">{exec.name}</td>
                            <td className="p-2 border">{exec.position}</td>
                            <td className="p-2 border">{exec.tenure}</td>
                            <td className="p-2 border">
                                <button onClick={() => handleDeleteExecutive(exec.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ManageExecutives;
