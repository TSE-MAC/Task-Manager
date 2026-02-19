import Button from "./Button";
import NoProjectImage from "../assets/no-projects.png";

export default function NoProjectSelected({onStartAddProject}) {

  return (
    <div className="mt-24 text-center w-2/3">
      <img
        src={NoProjectImage}
        alt="Empty task list "
        className="w-16 h-16 object-contain mx-auto"
      />
      <h2 className="text-2xl font-bold text-stone-500">Select a project</h2>
      <p className="text-stone-100 mb-4">Select a project to get started</p>
      <p className="mt-8">
        <Button onClick={onStartAddProject}>Create a new project</Button>
      </p>
    </div>
  );
}
