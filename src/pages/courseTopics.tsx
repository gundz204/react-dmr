import { useState } from "react";
import LayoutCourse from "../components/LayoutCourse";

interface SubTopic {
  id: string;
  title: string;
  content: string;
}

interface Topic {
  id: string;
  title: string;
  subTopics: SubTopic[];
}

// Dummy data awal
const initialCourseTopics: Topic[] = [
  {
    id: "t1",
    title: "Introduction to Figma",
    subTopics: [
      { id: "st1", title: "What is Figma?", content: "Figma is a design tool used for UI/UX design..." },
      { id: "st2", title: "Figma Interface", content: "The interface has toolbar, layers panel, and canvas..." },
    ],
  },
  {
    id: "t2",
    title: "Design Principles",
    subTopics: [
      { id: "st3", title: "Color Theory", content: "Colors influence user experience..." },
      { id: "st4", title: "Typography", content: "Typography helps in readability and hierarchy..." },
    ],
  },
];

function CourseTopics() {
  const [courseTopics, setCourseTopics] = useState<Topic[]>(initialCourseTopics);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);
  const [selectedSubIndex, setSelectedSubIndex] = useState(0);

  const selectedTopic = courseTopics[selectedTopicIndex];
  const selectedSubTopic = selectedTopic.subTopics[selectedSubIndex];

  const handleNext = () => {
    if (selectedSubIndex < selectedTopic.subTopics.length - 1) {
      setSelectedSubIndex(selectedSubIndex + 1);
    } else if (selectedTopicIndex < courseTopics.length - 1) {
      setSelectedTopicIndex(selectedTopicIndex + 1);
      setSelectedSubIndex(0);
    }
  };

  const handlePrev = () => {
    if (selectedSubIndex > 0) {
      setSelectedSubIndex(selectedSubIndex - 1);
    } else if (selectedTopicIndex > 0) {
      const prevTopicIndex = selectedTopicIndex - 1;
      setSelectedTopicIndex(prevTopicIndex);
      setSelectedSubIndex(courseTopics[prevTopicIndex].subTopics.length - 1);
    }
  };

  // Tambah Topic baru
  const handleAddTopic = () => {
    const title = prompt("Enter new topic title:");
    if (!title) return;
    const newTopic: Topic = {
      id: `t${Date.now()}`,
      title,
      subTopics: [],
    };
    setCourseTopics([...courseTopics, newTopic]);
  };

  // Tambah Sub-Topic baru
  const handleAddSubTopic = (topicIndex: number) => {
    const title = prompt("Enter sub-topic title:");
    const content = prompt("Enter sub-topic content:");
    if (!title || !content) return;
    const newSub: SubTopic = {
      id: `st${Date.now()}`,
      title,
      content,
    };
    const updatedTopics = [...courseTopics];
    updatedTopics[topicIndex].subTopics.push(newSub);
    setCourseTopics(updatedTopics);
  };

  return (
    <LayoutCourse title="Course Topics">
      <div className="flex flex-col lg:flex-row gap-6 min-h-100">
        {/* Konten materi */}
        <div className="flex-1 bg-white p-6 rounded-md shadow-sm min-h-[400px] flex flex-col">
          <div className="flex-1 overflow-y-auto mb-4">
            <h2 className="text-2xl font-bold mb-4">{selectedSubTopic?.title || "No Sub-Topic"}</h2>
            <p className="text-gray-700">{selectedSubTopic?.content || "Please add a sub-topic"}</p>
          </div>

          <div className="flex justify-between mt-4">
            <button
              className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100 transition"
              onClick={handlePrev}
              disabled={selectedTopicIndex === 0 && selectedSubIndex === 0}
            >
              Previous
            </button>
            <button
              className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100 transition"
              onClick={handleNext}
              disabled={selectedTopicIndex === courseTopics.length - 1 &&
                selectedSubIndex === selectedTopic.subTopics.length - 1}
            >
              Next
            </button>
          </div>
        </div>

        {/* Sidebar materi */}
        <div className="w-full lg:w-1/4 bg-gray-50 p-4 rounded-md shadow-sm flex flex-col h-full justify-between">
          <div>
            <h2 className="font-semibold text-lg mb-4">Topics</h2>
            {courseTopics.map((topic, tIndex) => (
              <div key={topic.id} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <h3
                    className={`font-medium cursor-pointer ${tIndex === selectedTopicIndex ? "text-blue-600" : "text-gray-700"}`}
                    onClick={() => { setSelectedTopicIndex(tIndex); setSelectedSubIndex(0); }}
                  >
                    {topic.title}
                  </h3>
                  <button
                    className="text-sm text-blue-500 hover:underline"
                    onClick={() => handleAddSubTopic(tIndex)}
                  >
                    + Sub-Topic
                  </button>
                </div>

                <ul className="ml-4">
                  {tIndex === selectedTopicIndex && topic.subTopics.map((sub, sIndex) => (
                    <li
                      key={sub.id}
                      className={`text-sm cursor-pointer mb-1 px-2 py-1 rounded ${sIndex === selectedSubIndex ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"}`}
                      onClick={() => setSelectedSubIndex(sIndex)}
                    >
                      {sub.title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Add Topic */}
            <button
              className="mt-2 w-full border-2 border-dashed border-gray-300 rounded-md p-2 text-gray-500 hover:bg-gray-100 transition"
              onClick={handleAddTopic}
            >
              + Add Topic
            </button>
          </div>

          {/* Back Button */}
          <button
            className="mt-4 w-full border rounded-md px-2 py-2 text-gray-700 hover:bg-gray-100 transition"
            onClick={() => window.history.back()}
          >
            Back
          </button>
        </div>
      </div>
    </LayoutCourse>
  );
}

export default CourseTopics;
