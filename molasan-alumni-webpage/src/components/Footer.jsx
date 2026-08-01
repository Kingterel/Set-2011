import { FaHeart, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="border-t border-slate-200/80 bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">MOLOSA SET 11</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Stronger together, always connected.</h3>
                    <p className="mt-2 max-w-xl text-sm text-slate-300">
                        A modern alumni experience for contributions, events, leadership, and community growth.
                    </p>
                </div>

                <div className="space-y-3 text-sm text-slate-300">
                    <div className="flex items-center gap-2">
                        <FaEnvelope className="text-emerald-400" />
                        <span>support@molasa.org</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaPhoneAlt className="text-emerald-400" />
                        <span>+234 800 000 0000</span>
                    </div>
                </div>
            </div>

            <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-between gap-2 text-sm text-slate-400 sm:flex-row">
                <p>© 2025 MOLASA Alumni. All rights reserved.</p>
                <p className="flex items-center gap-1">
                    Made with <FaHeart className="text-rose-400" /> for the community
                </p>
            </div>
        </footer>
    );
};

export default Footer;
