import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ChatRoom from "../components/ChatRoom";
import BirthdayCard from "./BirthdayCard";
import { FaWallet, FaCalendarAlt, FaBirthdayCake, FaRegNewspaper, FaUsers, FaHandsHelping } from "react-icons/fa";

const images = [
    "./src/assets/pic1.jpg", "./src/assets/pic2.jpg", "./src/assets/pic3.jpg",
    "./src/assets/pic4.jpg", "./src/assets/pic5.jpg", "./src/assets/pic6.jpg",
    "./src/assets/pic7.jpg", "./src/assets/pic8.jpg", "./src/assets/pic9.jpg",
    "./src/assets/pic10.jpg", "./src/assets/pic11.jpg", "./src/assets/pic12.jpg",
    "./src/assets/pic13.jpg", "./src/assets/pic14.jpg", "./src/assets/pic15.jpg",
    "./src/assets/pic16.jpg", "./src/assets/pic17.jpg", "./src/assets/pic18.jpg",
    "./src/assets/pic19.jpg", "./src/assets/pic20.jpg", "./src/assets/pic21.jpg",
    "./src/assets/pic22.jpg", "./src/assets/pic23.jpg", "./src/assets/pic24.jpg",
    "./src/assets/pic25.jpg", "./src/assets/pic26.jpg", "./src/assets/pic27.jpg",
];

const contributionImages = [
    "./src/assets/wallet/wallet.png",
    "./src/assets/wallet/naira.webp",
    "./src/assets/wallet/money.webp",
    "./src/assets/wallet/mon.jpeg",
];

const WeeklyContributionCard = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % contributionImages.length);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mt-4 w-full rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur">
            <div className="relative h-36 overflow-hidden rounded-xl">
                <img
                    src={contributionImages[currentIndex]}
                    alt="Contribution"
                    className="h-full w-full object-cover transition-opacity duration-500"
                />
            </div>
        </div>
    );
};

const HomePage = () => {
    const [events, setEvents] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [donationForm, setDonationForm] = useState({
        memberName: "",
        memberEmail: "",
        amount: "",
        type: "Welfare",
        message: "",
    });
    const [donationStatus, setDonationStatus] = useState({ type: "", message: "" });

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        fetch("http://localhost:5000/api/events")
            .then((response) => response.json())
            .then((data) => setEvents(Array.isArray(data) ? data : []))
            .catch((error) => console.error("Error fetching events:", error));

        fetch("http://localhost:5000/api/announcements")
            .then((response) => response.json())
            .then((data) => setAnnouncements(Array.isArray(data) ? data : []))
            .catch((error) => console.error("Error fetching announcements:", error));
    }, []);

    const handleDonationSubmit = async (event) => {
        event.preventDefault();
        setDonationStatus({ type: "loading", message: "Submitting your contribution..." });

        try {
            const response = await fetch("http://localhost:5000/api/donations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...donationForm,
                    amount: Number(donationForm.amount),
                }),
            });

            if (!response.ok) {
                throw new Error("Unable to submit donation.");
            }

            setDonationStatus({ type: "success", message: "Thank you for your support. Your donation has been logged." });
            setDonationForm({ memberName: "", memberEmail: "", amount: "", type: "Welfare", message: "" });
        } catch (error) {
            console.error("Donation submission failed:", error);
            setDonationStatus({ type: "error", message: "Something went wrong. Please try again." });
        }
    };

    return (
        <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <section className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-slate-950 p-8 shadow-[0_20px_90px_-20px_rgba(15,23,42,0.35)] lg:p-12">
                    <div className="absolute inset-0">
                        {images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`Slide ${index + 1}`}
                                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
                                style={{ opacity: index === currentIndex ? 1 : 0 }}
                            />
                        ))}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-emerald-900/70" />
                    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl text-white">
                            <p className="mb-3 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-200">
                                Alumni network • Set 11
                            </p>
                            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
                                Connect, contribute, and grow with the community.
                            </h2>
                            <p className="mt-4 text-lg leading-8 text-slate-200">
                                Stay connected with fellow alumni, manage contributions effortlessly, and participate in meaningful events and leadership opportunities.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link to="/members" className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400">
                                    Explore Members
                                </Link>
                                <Link to="/events" className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20">
                                    View Events
                                </Link>
                            </div>
                        </div>

                        <div className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-white/10 p-4 backdrop-blur md:grid-cols-2 lg:min-w-[320px]">
                            <div className="rounded-2xl bg-white/90 p-4 text-slate-900">
                                <div className="flex items-center gap-2 text-emerald-600">
                                    <FaUsers />
                                    <span className="text-sm font-semibold">Active Network</span>
                                </div>
                                <p className="mt-2 text-3xl font-black">300+</p>
                            </div>
                            <div className="rounded-2xl bg-emerald-500/90 p-4 text-white">
                                <div className="flex items-center gap-2">
                                    <FaHandsHelping />
                                    <span className="text-sm font-semibold">Support Offered</span>
                                </div>
                                <p className="mt-2 text-3xl font-black">24/7</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {[
                        { title: "Weekly Contribution", icon: <FaWallet size={22} />, color: "from-sky-500 to-cyan-600", component: <WeeklyContributionCard /> },
                        { title: "Upcoming Events", icon: <FaCalendarAlt size={22} />, color: "from-amber-500 to-orange-600" },
                        { title: "Birthdays", icon: <FaBirthdayCake size={22} />, color: "from-pink-500 to-rose-600", component: <BirthdayCard /> },
                        { title: "News & Updates", icon: <FaRegNewspaper size={22} />, color: "from-emerald-500 to-green-600" },
                    ].map((item, index) => (
                        <div key={index} className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-5 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.25)] backdrop-blur">
                            <div className={`inline-flex rounded-2xl bg-gradient-to-br ${item.color} p-3 text-white`}>
                                {item.icon}
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-slate-900">{item.title}</h3>
                            {item.component ? <div className="w-full">{item.component}</div> : <p className="mt-2 text-sm text-slate-600">Fresh updates from the alumni circle.</p>}
                        </div>
                    ))}
                </section>

                <section className="mt-10 rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_12px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur lg:p-8">
                    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Community highlights</p>
                            <h3 className="text-3xl font-semibold text-slate-900">Upcoming events</h3>
                        </div>
                        <Link to="/dashboard" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                            Open dashboard →
                        </Link>
                    </div>

                    {events.length > 0 ? (
                        <div className="grid gap-5 lg:grid-cols-3">
                            {events.map((event) => (
                                <div key={event.id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg">
                                    <h4 className="text-xl font-semibold text-slate-900">{event.title}</h4>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">{event.description}</p>
                                    <p className="mt-4 text-sm font-semibold text-emerald-600">
                                        Date: {new Date(event.date).toLocaleDateString()}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[1.25rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-slate-500">
                            No upcoming events at the moment.
                        </div>
                    )}
                </section>

                <section className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_12px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur lg:p-8">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Community updates</p>
                                <h3 className="text-2xl font-semibold text-slate-900">Announcements</h3>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {announcements.length > 0 ? announcements.slice(0, 4).map((item) => (
                                <div key={item._id} className="rounded-[1.2rem] border border-slate-200 bg-slate-50 p-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <h4 className="text-base font-semibold text-slate-900">{item.title}</h4>
                                        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">{item.type}</span>
                                    </div>
                                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.body}</p>
                                </div>
                            )) : <div className="rounded-[1.2rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-slate-500">No announcements yet.</div>}
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_12px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur lg:p-8">
                        <div className="mb-5">
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Support the movement</p>
                            <h3 className="text-2xl font-semibold text-slate-900">Make a donation</h3>
                        </div>
                        <form onSubmit={handleDonationSubmit} className="space-y-3">
                            <input required value={donationForm.memberName} onChange={(event) => setDonationForm({ ...donationForm, memberName: event.target.value })} placeholder="Your name" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500" />
                            <input required type="email" value={donationForm.memberEmail} onChange={(event) => setDonationForm({ ...donationForm, memberEmail: event.target.value })} placeholder="Email address" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500" />
                            <div className="grid gap-3 sm:grid-cols-2">
                                <input required type="number" min="100" value={donationForm.amount} onChange={(event) => setDonationForm({ ...donationForm, amount: event.target.value })} placeholder="Amount (₦)" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500" />
                                <select value={donationForm.type} onChange={(event) => setDonationForm({ ...donationForm, type: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500">
                                    <option value="Welfare">Welfare</option>
                                    <option value="Celebration">Celebration</option>
                                    <option value="Bereavement">Bereavement</option>
                                    <option value="Freewill">Freewill</option>
                                    <option value="Emergency">Emergency</option>
                                </select>
                            </div>
                            <textarea value={donationForm.message} onChange={(event) => setDonationForm({ ...donationForm, message: event.target.value })} placeholder="Leave a short message" rows="3" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500" />
                            <button type="submit" className="w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-500">Send contribution</button>
                        </form>
                        {donationStatus.message && (
                            <p className={`mt-3 text-sm ${donationStatus.type === "error" ? "text-red-600" : "text-emerald-700"}`}>
                                {donationStatus.message}
                            </p>
                        )}
                    </div>
                </section>

                <section className="mt-10 rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_12px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur lg:p-8">
                    <div className="mb-4 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Stay in touch</p>
                        <h3 className="text-3xl font-semibold text-slate-900">Chat room</h3>
                    </div>
                    <div className="mx-auto max-w-3xl">
                        <ChatRoom />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HomePage;
