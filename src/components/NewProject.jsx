import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";
import Button from "./Button";
export default function NewProject({ onAdd,onCancel }) {
  const modal = useRef();

  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDate = dueDate.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredDate.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDate,
    });
  }
  
  return (
    <>
      <Modal ref={modal}>
        <h2 className="text-xl font-bold mb-4">Invalid Input</h2>
        <p className="mb-4">Please fill in all fields.</p>
        <form method="dialog">
          <Button className="px-4 py-2 bg-stone-700 text-white rounded">
            Close
          </Button>
        </form>
      </Modal>

      <div className="w-1/3 mt-16 ">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button className=" text-stone-600   hover:text-stone-900" onClick={onCancel}>
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-md bg-stone-700 text-stone-50  hover:bg-stone-950 "
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input ref={title} label="Title" type="text" />
          <Input ref={description} label="Description    " textarea />
          <Input ref={dueDate} label="Due Date" type="date" />
        </div>
      </div>
    </>
  );
}
