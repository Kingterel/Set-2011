import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCalendarPlus, FaUpload } from "react-icons/fa";

const EventManagement = () => {
    const [events, setEvents] = useState([]);
    const [eventData, setEventData] = useState({ title: "", date: "", time: "", location: "", description: "", category: "Community" });
    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("http://localhost:5000/api/events").then((response) => setEvents(response.data)).catch((error) => console.error(error));
    }, []);

    const handleChange = (event) => {
        const { name, value, type, files } = event.target;
        if (type === "file") {
            const file = files[0];
            if (file) {
                setEventData({ ...eventData, bannerImage: file });
                setImagePreview(URL.createObjectURL(file));
            }
        } else {
            setEventData({ ...eventData, [name]: value });
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!eventData.title || !eventData.date || !eventData.time || !eventData.location || !eventData.description) {
            setError("Please fill in all required fields.");
            return;
        }
        setError("");
        const formData = new FormData();
        Object.entries(eventData).forEach(([key, value]) => formData.append(key, value));
        try {
            const response = await axios.post("http://localhost:5000/api/events", formData, { headers: { "Content-Type": "multipart/form-data" } });
            setEvents([response.data, ...events]);
            setEventData({ title: "", date: "", time: "", location: "", description: "", category: "Community" });
            setImagePreview(null);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="mx-auto max-w-5xl rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-emerald-700"><FaCalendarPlus /> Post an event</h2>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

            <form onSubmit={handleSubmit} className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-4">
                    <input type="text" name="title" placeholder="Event Title" value={eventData.title} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" required />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <input type="date" name="date" value={eventData.date} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" required />
                        <input type="time" name="time" value={eventData.time} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" required />
                    </div>
                    <input type="text" name="location" placeholder="Location" value={eventData.location} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" required />
                    <textarea name="description" placeholder="Event Description" value={eventData.description} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" rows="4" required />
                    <input type="text" name="category" placeholder="Category" value={eventData.category} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
                    <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                        <FaUpload className="text-emerald-600" />
                        <span>{eventData.bannerImage ? eventData.bannerImage.name : "Upload banner image"}</span>
                        <input type="file" name="bannerImage" accept="image/*" onChange={handleChange} className="hidden" />
                    </label>
                    <button type="submit" className="w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white">Post event</button>
                </div>
                <div>
                    {imagePreview && <img src={imagePreview} alt="Preview" className="h-56 w-full rounded-[1.25rem] object-cover" />}
                    <div className="mt-4 space-y-3">
                        {events.map((event) => (
                            <div key={event._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                <p className="font-semibold text-slate-900">{event.title}</p>
                                <p className="text-sm text-slate-600">{event.date} • {event.location}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </form>
        </div>
    );
};

export default EventManagement;
