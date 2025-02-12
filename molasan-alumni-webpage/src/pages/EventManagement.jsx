import React, { useState } from "react";
import { FaCalendarPlus, FaUpload } from "react-icons/fa";

const EventManagement = ({ onPostEvent }) => {
    const [eventData, setEventData] = useState({
        title: "",
        date: "",
        time: "",
        location: "",
        description: "",
        image: null,
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        if (type === "file") {
            const file = files[0];
            if (file) {
                setEventData({ ...eventData, image: file });
                setImagePreview(URL.createObjectURL(file)); // Generate preview
            }
        } else {
            setEventData({ ...eventData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation: Ensure all required fields are filled
        if (!eventData.title || !eventData.date || !eventData.time || !eventData.location || !eventData.description) {
            setError("Please fill in all required fields.");
            return;
        }

        setError(""); // Clear previous errors

        if (onPostEvent) onPostEvent(eventData);

        // Reset form after submission
        setEventData({ title: "", date: "", time: "", location: "", description: "", image: null });
        setImagePreview(null);
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl">
            <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2">
                <FaCalendarPlus /> Post an Event
            </h2>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Event Title"
                    value={eventData.title}
                    onChange={handleChange}
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
                <div className="grid grid-cols-2 gap-4">
                    <input
                        type="date"
                        name="date"
                        value={eventData.date}
                        onChange={handleChange}
                        className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                    />
                    <input
                        type="time"
                        name="time"
                        value={eventData.time}
                        onChange={handleChange}
                        className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                        required
                    />
                </div>
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={eventData.location}
                    onChange={handleChange}
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
                <textarea
                    name="description"
                    placeholder="Event Description"
                    value={eventData.description}
                    onChange={handleChange}
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                    rows="4"
                    required
                ></textarea>

                {/* File Upload with Preview */}
                <label className="flex items-center gap-2 p-3 border rounded-lg w-full cursor-pointer bg-gray-100 hover:bg-gray-200">
                    <FaUpload className="text-green-600" />
                    <span>{eventData.image ? eventData.image.name : "Upload Event Image"}</span>
                    <input type="file" name="image" accept="image/*" onChange={handleChange} className="hidden" />
                </label>

                {/* Show image preview if uploaded */}
                {imagePreview && (
                    <div className="mt-3 flex justify-center">
                        <img src={imagePreview} alt="Event Preview" className="w-32 h-32 rounded-lg shadow-md" />
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
                >
                    Post Event
                </button>
            </form>
        </div>
    );
};

export default EventManagement;
