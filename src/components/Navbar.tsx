import type { FC } from "react";
import { Bell, Menu } from "lucide-react";

interface NavbarProps {
    onToggleSidebar: () => void;
    title?: string;
}

const Navbar: FC<NavbarProps> = ({ onToggleSidebar, title }) => {
    return (
        <header className="flex items-center justify-between px-5 z-2 lg:px-8 py-4 bg-white shadow-sm">
            {/* Hamburger + Title */}
            <div className="flex items-center gap-3">
                <button
                    className="block lg:hidden  rounded-md hover:bg-gray-100"
                    onClick={onToggleSidebar}
                >
                    <Menu size={24} />
                </button>
                <h2 className="text-lg font-semibold">{title}</h2>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
                <Bell className="cursor-pointer text-gray-600" />
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center">
  <span className="text-sm font-medium text-blue-700">PG</span>
</div>

                </div>
            </div>
        </header>
    );
};

export default Navbar;
