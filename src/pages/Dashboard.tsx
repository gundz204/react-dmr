import Layout from "../components/Layout";
import { FaBook, FaCheckCircle, FaFileAlt, FaUsers } from "react-icons/fa";

function Dashboard() {
    const stats = [
        { id: 1, label: "Total Courses", value: 12, icon: FaBook, bgColor: "bg-blue-200", textColor: "text-blue-800" },
        { id: 2, label: "Published Courses", value: 8, icon: FaCheckCircle, bgColor: "bg-green-200", textColor: "text-green-800" },
        { id: 3, label: "Draft Courses", value: 4, icon: FaFileAlt, bgColor: "bg-yellow-200", textColor: "text-yellow-800" },
        { id: 4, label: "Total Users", value: 120, icon: FaUsers, bgColor: "bg-purple-200", textColor: "text-purple-800" },
    ];

    const recentActivities = [
        { id: 1, user: "John Doe", action: "added a new course", course: "Master Design System In Figma", date: "Today, 10:15 AM" },
        { id: 2, user: "Jane Smith", action: "updated course", course: "Super Creative Background Creation", date: "Yesterday, 4:24 PM" },
        { id: 3, user: "Mike Johnson", action: "published a course", course: "How To Master Colors In Visual Design", date: "April 13, 2022 - 3:00 PM" },
    ];

    return (
        <Layout title="Dashboard">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.id}
                            className={`${stat.bgColor} p-6 rounded-2xl shadow-md flex flex-col items-center justify-center transition-transform transform hover:scale-105`}
                        >
                            <div className={`mb-3 ${stat.textColor}`}>
                                <Icon className="text-3xl" />
                            </div>
                            <span className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</span>
                            <span className={`mt-1 font-medium ${stat.textColor}`}>{stat.label}</span>
                        </div>
                    );
                })}
            </div>

            {/* Recent Activities */}
            <div className="bg-white p-6 rounded-2xl shadow-md">
                <h2 className="text-2xl font-semibold mb-6">Recent Activities</h2>
                <ul className="space-y-4">
                    {recentActivities.map((activity) => (
                        <li key={activity.id} className="flex items-center justify-between border-b last:border-b-0 pb-3">
                            <div>
                                <span className="font-medium text-gray-800">{activity.user}</span> {activity.action}{" "}
                                <span className="font-medium text-gray-900">{activity.course}</span>
                            </div>
                            <span className="text-gray-400 text-sm">{activity.date}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </Layout>
    );
}

export default Dashboard;
