import { useParams, useNavigate } from "react-router-dom";
import LayoutCourse from "../components/LayoutCourse";
import { useEffect } from "react";
import { useClassStore } from "../stores/classStore";

const CourseDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { classDetail, loading, error, fetchClassDetail } = useClassStore();

    useEffect(() => {
        if (id) fetchClassDetail(id);
    }, [id]);

    const topics = classDetail?.subClasses?.map((sub) => ({
        id: sub._id,
        title: sub.title,
        duration: "", // jika API belum ada duration
        level: sub.level || "",
    }));

    const formatRupiah = (num: number) =>
        num.toLocaleString("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        });

    if (loading) {
        return (
            <LayoutCourse title="Loading...">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-400"></div>
                </div>
            </LayoutCourse>
        );
    }

    if (error) {
        return (
            <LayoutCourse title="Error">
                <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-16 h-16 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01M12 3a9 9 0 11-9 9 9 9 0 019-9z"
                        />
                    </svg>
                    <h1 className="text-3xl font-bold text-red-500">Oops!</h1>
                    <p className="text-gray-600">Terjadi kesalahan. Silahkan refresh halaman.</p>
                </div>
            </LayoutCourse>
        );
    }

    if (!classDetail) {
        return (
            <LayoutCourse title="Class Not Found">
                <div className="text-center py-10">
                    <h1 className="text-3xl font-bold text-gray-700 mb-4">Class not found</h1>
                    <button
                        className="px-6 py-2 border border-blue-400 text-blue-500 rounded-lg hover:bg-blue-50 transition"
                        onClick={() => navigate("/courses")}
                    >
                        Back to Courses
                    </button>
                </div>
            </LayoutCourse>
        );
    }

    const isFree = classDetail.price === 0;

    return (
        <LayoutCourse title={classDetail.title}>
            {/* Hero Section */}
            <div className="bg-gray-100 p-8 rounded-lg shadow-md mb-10">
                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="w-full lg:w-1/3 h-72 rounded-lg overflow-hidden shadow-lg">
                        <img
                            src={classDetail.image}
                            alt={classDetail.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex-1 flex flex-col justify-between bg-white p-6 rounded-lg shadow-md">
                        <div className="space-y-4">
                            <h1 className="text-3xl font-bold text-gray-800">{classDetail.title}</h1>
                            <p className="text-gray-700">{classDetail.description}</p>
                            <p className="text-gray-600 font-medium">
                                Price: {isFree ? "Free" : formatRupiah(classDetail.price)}
                            </p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-4">
                            {!isFree && (
                                <button
                                    className="px-6 py-2 rounded-lg font-medium transition bg-green-500 text-white hover:bg-green-600"
                                    onClick={() => navigate(`/courses/${classDetail._id}/buy`)}
                                >
                                    Buy Now
                                </button>
                            )}

                            <button
                                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
                                onClick={() => navigate("/courses")}
                            >
                                Back to Courses
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Topics Section */}
            {topics && topics.length > 0 && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-800">Course Moduls</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {topics.map((topic) => (
                            <div
                                key={topic.id}
                                className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer border border-gray-200"
                                onClick={() => navigate(`/courses-topics/${topic.id}`)}
                            >
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{topic.title}</h3>
                                <p className="text-gray-500 text-sm">
                                    {topic.duration || topic.level}
                                </p>
                            </div>
                        ))}

                        {/* Card Add Topic */}
                        <div className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-5 cursor-pointer hover:bg-gray-50 transition">
                            <span className="text-gray-400 font-semibold">+ Add Topic</span>
                        </div>
                    </div>
                </div>
            )}
        </LayoutCourse>
    );
};

export default CourseDetail;
