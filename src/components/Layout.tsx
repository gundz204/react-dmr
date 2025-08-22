import { useState, type FC, type ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout: FC<LayoutProps> = ({ children, title }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar desktop (selalu tampil di kiri) */}
            <div className="hidden md:block fixed left-0 top-0 h-full w-50 bg-white shadow-md">
                <Sidebar isOpen={true} onClose={() => { }} />
            </div>

            {/* Sidebar mobile (overlay) */}
            <div className="md:hidden">
                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            </div>

            {/* Main area */}
            <div className="flex-1 flex flex-col md:ml-50">
                <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} title={title}  />
                <main className="p-6 flex-1 overflow-y-auto">{children}</main>
            </div>
        </div>
    );
};

export default Layout;
