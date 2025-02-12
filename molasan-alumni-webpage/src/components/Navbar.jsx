import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../assets/set11.jpg"; // Adjust the path based on your folder structure

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-green-700 text-white p-4 shadow-md fixed w-full top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center space-x-4">
                    <img src={Logo} alt="MOLASAN Logo" className="w-12 h-12 rounded-full" />
                    <h1 className="text-xl font-semibold">MOLOSA SET 11</h1>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-6 text-lg">
                    <li><Link to="/" className="hover:text-gray-300">Home</Link></li>
                    <li><Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link></li>
                    <li><Link to="/loans" className="hover:text-gray-300">Loans</Link></li>
                    <li><Link to="/exco" className="hover:text-gray-300">Exco</Link></li>
                    <li><Link to="/financial-reports" className="hover:text-gray-300">Reports</Link></li>
                    <li><Link to="/admin" className="hover:text-gray-300">Admin</Link></li>
                    <li><Link to="/members" className="hover:text-gray-300">Members</Link></li>
                </ul>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white text-2xl" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <ul className="md:hidden bg-green-800 p-4 flex flex-col space-y-3 text-lg">
                    <li><Link to="/" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Home</Link></li>
                    <li><Link to="/dashboard" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Dashboard</Link></li>
                    <li><Link to="/loans" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Loans</Link></li>
                    <li><Link to="/exco" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Exco</Link></li>
                    <li><Link to="/financial-reports" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Reports</Link></li>
                    <li><Link to="/admin" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Admin</Link></li>
                    <li><Link to="/members" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Members</Link></li>

                </ul>
            )}
        </nav>
    );
};

export default Navbar;
