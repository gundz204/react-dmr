import Layout from "../components/Layout";
import CourseCard from "../components/CourseCard";
import AddCourseButton from "../components/AddCourseButton";
import { useEffect, useState } from "react";
import { useClassStore } from "../stores/classStore";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import AddCoursePopup from "../components/AddCoursePopUp"

const CoursesPage = () => {
    const { classes, loading, error, fetchClasses } = useClassStore();
    const [addCourse, setAddCourse] = useState(false);

    useEffect(() => {
        fetchClasses();
    }, []);

    function handleAddCourse (){
        setAddCourse(true)
    }

    return (
        <Layout title="Courses">
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-500"></div>
                </div>

            ) : error ? (
                <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                    <ExclamationCircleIcon className="w-20 h-20 text-gray-500" />
                    <h1 className="text-5xl font-bold text-gray-500">Error</h1>
                    <p className="text-lg text-gray-600">Silahkan refresh halaman</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {classes.map((c) => (
                        <CourseCard key={c._id} {...c} />
                    ))}
                    <AddCourseButton onClick={handleAddCourse} />
                    <AddCoursePopup open={addCourse} onClose={() => setAddCourse(false)} />
                </div>
            )}
        </Layout>
    );
};

export default CoursesPage;
