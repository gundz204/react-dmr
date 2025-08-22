import { type FC, type ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout: FC<LayoutProps> = ({ children, title }) => {
    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Navbar */}
            <Navbar onToggleSidebar={() => {}} title={title} />
                
            {/* Konten utama */}
            <main className="p-6 flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default Layout;
