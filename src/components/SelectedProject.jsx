import { useState, useRef } from "react";
import Button from "./Button";

export default function SelectedProject({ project, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  const titleRef = useRef();
  const descriptionRef = useRef();
  const dateRef = useRef();

  const formattedDate = new Date(project.dueDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function handleSaveEdit() {
    onUpdate(project.id, {
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      dueDate: dateRef.current.value,
    });
    setIsEditing(false);
  }

  return (
    <div className="w-1/2 mt-16">
      <header className="pb-4 mb-4 border-b-2 border-stone-300">
        <div className="flex items-center justify-between">

          {!isEditing ? (
            <h1 className="text-3xl font-bold text-stone-600 mb-2">
              {project.title}
            </h1>
          ) : (
            <input
              ref={titleRef}
              defaultValue={project.title}
              className="border px-2 py-1 rounded w-1/3"
            />
          )}

          <div className="flex gap-3">
            {!isEditing && (
              <button
                className="text-blue-600 hover:text-blue-900"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
            )}

            <button
              className="text-stone-600 hover:text-stone-900"
              onClick={() => onDelete(project.id)}
            >
              Delete
            </button>
          </div>
        </div>

        {!isEditing ? (
          <p className="mb-4 text-stone-400">{formattedDate}</p>
        ) : (
          <input
            type="date"
            ref={dateRef}
            defaultValue={project.dueDate}
            className="border px-2 py-1 rounded"
          />
        )}

        {!isEditing ? (
          <p className="text-stone-600 whitespace-pre-wrap">
            {project.description}
          </p>
        ) : (
          <textarea
            ref={descriptionRef}
            defaultValue={project.description}
            className="border px-2 py-1 rounded w-full "
          />
        )}

        {isEditing && (
          <div className="mt-4 flex gap-3">
            <Button onClick={handleSaveEdit}>Save</Button>
            <Button onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        )}
      </header>

      <h2 className="text-xl font-semibold text-stone-700">TASK</h2>
    </div>
  );
}
