import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../assets/set11.jpg";

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/loans", label: "Loans" },
    { to: "/exco", label: "Exco" },
    { to: "/financial-reports", label: "Reports" },
    { to: "/admin", label: "Admin" },
    { to: "/members", label: "Members" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                <NavLink to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                    <img src={Logo} alt="MOLASAN Logo" className="h-11 w-11 rounded-full border border-white/20 object-cover shadow-lg" />
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-300">MOLASA</p>
                        <h1 className="text-base font-semibold text-white">Set 11 Community</h1>
                    </div>
                </NavLink>

                <ul className="hidden items-center gap-2 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.to}>
                            <NavLink
                                to={link.to}
                                className={({ isActive }) =>
                                    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-emerald-500 text-white shadow-lg" : "text-slate-200 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <button className="rounded-full border border-white/20 p-2 text-2xl text-white md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {isOpen && (
                <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
                    <ul className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className={({ isActive }) =>
                                        `block rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-emerald-500 text-white" : "text-slate-200 hover:bg-white/10"
                                        }`
                                    }
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
