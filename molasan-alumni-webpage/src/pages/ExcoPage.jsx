import React from "react";
import { FiUser, FiPhone, FiMail } from "react-icons/fi";

const ExcoPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-8 m-15">
            <h1 className="text-4xl font-bold text-green-800 mb-8 text-center">Executive Committee</h1>

            {/* Current Executives */}
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                <h2 className="text-3xl font-semibold text-green-700 mb-6">Current Executives</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Abeh Abel Abee", position: "President", phone: "+123 00 000 000 00", email: "Abeh@example.com" },
                        { name: "James Aondoakaa", position: "Vice President", phone: "+234 00 000 000 00", email: "james@example.com" },
                        { name: "Joy Akaakohol", position: "Secretary", phone: "+234 00 000 000 00", email: "joy@example.com" },
                    ].map((exco, index) => (
                        <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md flex flex-col space-y-4 border-l-8 border-green-600 transition-transform transform hover:scale-105">
                            <div className="flex items-center space-x-4">
                                <FiUser className="text-green-700 text-4xl" />
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{exco.name}</h3>
                                    <p className="text-gray-700 text-lg">{exco.position}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-700">
                                <FiPhone className="text-green-700 text-4xl" />
                                <p>{exco.phone}</p>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-700">
                                <FiMail className="text-green-700 text-4xl" />
                                <p>{exco.email}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Past Executives */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-semibold text-green-700 mb-6">Past Executives</h2>
                <table className="w-full text-left border-collapse shadow-md rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-green-700 text-white">
                            <th className="p-4">Name</th>
                            <th className="p-4">Position</th>
                            <th className="p-4">Year</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { name: "Chewe Blessing", position: "President", year: "2022-2024" },
                            { name: "Ibiam Desmond", position: "Vice President", year: "2022-2024" },
                            { name: "Ngutswen Juliet", position: "Secretary", year: "2022-2024" },
                        ].map((exco, index) => (
                            <tr key={index} className="border-b hover:bg-gray-100 transition-colors">
                                <td className="p-4 text-lg text-gray-900">{exco.name}</td>
                                <td className="p-4 text-lg text-gray-700">{exco.position}</td>
                                <td className="p-4 text-lg text-gray-700">{exco.year}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ExcoPage;