import Button from "./Button.jsx";

export default function ProjectSidebar({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectedId,
  onClearAllProjects,
}) {
  return (
    <aside className="w-1/3 h-auto px-8 py-16 bg-stone-900 text-stone-50  rounded-r-xl ">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200 ">
        Your Project{" "}
      </h2>
      <div>
       <span className="flex gap-4">
       
        <Button onClick={onStartAddProject}>+ Add Project</Button>
         <Button
          onClick={onClearAllProjects}
          className=" w-2/3 bg-red-700 text-white py-2 rounded hover:bg-red-600 "
        >
          Clear All Projects
        </Button> 
        </span>
      </div>

      <ul className=" mt-2">
        {projects.map((project) => {
          let cssClasses =
            "w-full text-left px-2 py-2 rounded-sm my-1  hover:text-stone-200 bg-stone-800 hover:bg-stone-700";

          if (project.id === selectedProjectedId) {
            cssClasses += " text-stone-100 bg-stone-700 text-stone-200";
          } else {
            cssClasses += " text-stone-400";
          }

          return (
            <li key={project.id}>
              <button
                className={cssClasses}
                onClick={() => onSelectProject(project.id)}
              >
                {project.title}
                {project.dueDate && (
                  <span className="ml-2 text-xs text-stone-500">
                    (Due:{" "}
                    {new Date(project.dueDate).toLocaleDateString("en-IN")})
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
