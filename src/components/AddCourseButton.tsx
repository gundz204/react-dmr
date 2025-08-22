import type { FC } from "react";
import { Plus } from "lucide-react";

const AddCourseButton: FC<{ onClick?: () => void }> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="w-full flex flex-col items-center justify-center border-2 border-dashed border-blue-300 rounded-2xl text-blue-500 hover:bg-blue-50 hover:border-blue-400 transition"
        >
            <Plus size={80} className="mb-4" />
            <span className="font-semibold text-lg">Add Course</span>
        </button>
    );
};

export default AddCourseButton;
