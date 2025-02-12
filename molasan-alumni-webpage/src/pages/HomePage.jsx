import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ChatRoom from "../components/ChatRoom"; // Import the ChatRoom component
import {
    FaUserFriends,
    FaCalendarAlt,
    FaBirthdayCake,
    FaRegNewspaper,
} from "react-icons/fa";

const images = [
    "./src/assets/pic1.jpg",
    "./src/assets/pic2.jpg",
    "./src/assets/pic3.jpg",
    "./src/assets/pic4.jpg",
    "./src/assets/pic5.jpg",
    "./src/assets/pic6.jpg",
    "./src/assets/pic7.jpg",
    "./src/assets/pic8.jpg",
    "./src/assets/pic9.jpg",
    "./src/assets/pic10.jpg",
    "./src/assets/pic11.jpg",
    "./src/assets/pic12.jpg",
    "./src/assets/pic13.jpg",
    "./src/assets/pic14.jpg",
    "./src/assets/pic15.jpg",
    "./src/assets/pic16.jpg",
    "./src/assets/pic17.jpg",
    "./src/assets/pic18.jpg",
    "./src/assets/pic19.jpg",
    "./src/assets/pic20.jpg",
    "./src/assets/pic21.jpg",
    "./src/assets/pic22.jpg",
    "./src/assets/pic23.jpg",
    "./src/assets/pic24.jpg",
    "./src/assets/pic25.jpg",
    "./src/assets/pic26.jpg",
    "./src/assets/pic27.jpg",
];

const HomePage = () => {
    const [events, setEvents] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-change images every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Fetch events from the backend
    useEffect(() => {
        fetch("/api/events")
            .then((response) => response.json())
            .then((data) => setEvents(data))
            .catch((error) => console.error("Error fetching events:", error));
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 font-[Poppins]">
            <Navbar />

            {/* Hero Section */}
            <div className="relative w-full max-w-screen-xl mx-auto h-[500px] overflow-hidden rounded-xl shadow-lg mt-16">
                <div className="absolute inset-0 w-full h-full flex transition-transform duration-700 ease-in-out">
                    {images.map((img, index) => (
                        <img
                            key={index}
                            src={img}
                            alt={`Slide ${index + 1}`}
                            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
                            style={{ opacity: index === currentIndex ? 1 : 0 }}
                        />
                    ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-700/70 to-green-900/80 flex flex-col items-center justify-center text-white text-center px-6">
                    <h2 className="text-6xl font-bold drop-shadow-lg">
                        MOLOSA SET '11
                    </h2>
                    <p className="text-lg mt-4 max-w-2xl drop-shadow-md leading-relaxed">
                        Stay connected with fellow alumni, manage contributions effortlessly, apply for loans with ease, and take part in elections seamlessly.
                    </p>
                    <button className="mt-6 px-10 py-4 bg-white text-green-700 font-semibold rounded-lg shadow-md hover:bg-green-100 transition-all transform hover:scale-105">
                        Get Started
                    </button>
                </div>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full max-w-screen-xl mx-auto px-6">
                {[
                    { title: "Members Profile", icon: <FaUserFriends size={40} />, color: "bg-blue-500" },
                    { title: "Upcoming Events", icon: <FaCalendarAlt size={40} />, color: "bg-yellow-500" },
                    { title: "Birthdays", icon: <FaBirthdayCake size={40} />, color: "bg-pink-500" },
                    { title: "News & Updates", icon: <FaRegNewspaper size={40} />, color: "bg-green-500" },
                ].map((item, index) => (
                    <div
                        key={index}
                        className={`flex flex-col items-center justify-center p-8 text-white ${item.color} rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer`}
                    >
                        {item.icon}
                        <span className="text-2xl font-semibold mt-3">{item.title}</span>
                    </div>
                ))}
            </div>

            {/* Events Section */}
            <section className="p-10 max-w-screen-xl mx-auto mt-16 bg-white shadow-lg rounded-xl">
                <h3 className="text-3xl font-semibold text-green-700 mb-6">Upcoming Events</h3>
                {events.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="bg-gray-50 shadow-md rounded-lg p-6 border-l-4 border-green-600 hover:shadow-lg transition-all"
                            >
                                <h4 className="text-xl font-semibold text-green-700">{event.title}</h4>
                                <p className="mt-2 text-gray-700">{event.description}</p>
                                <p className="mt-2 text-gray-500 text-sm">Date: {new Date(event.date).toLocaleDateString()}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No upcoming events at the moment.</p>
                )}
            </section>

            {/* Chat Room Section */}
            <section className="p-6 mt-16 bg-gray-100">
                <h3 className="text-3xl font-semibold text-green-800 mb-4 text-center">
                    Chat Room
                </h3>
                <div className="max-w-screen-md mx-auto">
                    <ChatRoom />
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-green-900 text-white text-center py-6 mt-16">
                &copy; {new Date().getFullYear()} MOLASAN '11 Alumni | All Rights Reserved
            </footer>
        </div>
    );
};

export default HomePage;
