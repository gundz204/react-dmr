import type { FC } from "react";
import {
    Home,
    BookOpen,
    X,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: FC<SidebarProps> = ({ isOpen, onClose }) => {
    const menus = [
        { name: "Dashboard", icon: <Home size={24} />, url: '/' },
        { name: "Courses", icon: <BookOpen size={24} />, url: '/courses' },
    ];

    const navigate = useNavigate();
    const location = useLocation();

    return (
        <>
            {/* Backdrop (mobile only) */}
            {
                isOpen && (
                    <div
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 lg:hidden"
                        onClick={onClose}
                    />
                )
            }

            <aside
                className={`fixed top-0 left-0 h-full bg-white px-4 py-4 shadow-md transition-transform duration-300 ease-in-out z-40
      w-50 ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
            >
                {/* Close Button (Mobile only) */}
                <div className="flex lg:px-3 items-center justify-between mb-6">
                    {/* Title */}
                    <h1 className="text-2xl font-extrabold tracking-wide">
                        <span className="text-black">Un</span>
                        <span className="text-blue-600">coders</span>
                    </h1>

                    {/* Close Button */}
                    <button
                        className="lg:hidden"
                        onClick={onClose}
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Menu */}
                <nav className="flex-1">
                    <ul className="space-y-2 text-gray-700">
                    {menus.map((menu) => {
                        const isActive = location.pathname === menu.url; // cek menu aktif

                        return (
                            <li
                                key={menu.name}
                                className={`flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer hover:text-blue-500 ${
                                    isActive ? "bg-gray-100 text-blue-500" : "hover:bg-gray-50"
                                }`}
                                onClick={() => {
                                    navigate(menu.url);
                                    onClose();
                                }}
                            >
                                {menu.icon}
                                <span>{menu.name}</span>
                            </li>
                        );
                    })}
                </ul>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
