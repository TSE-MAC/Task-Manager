import { createPortal } from "react-dom";
import { useRef, useImperativeHandle, forwardRef } from "react";

const Modal = forwardRef(function Modal({ children }, ref) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
  <dialog
    ref={dialog}
    className="w-52 p-6 rounded-md shadow-xl fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 backdrop:bg-black/50"
  >
    {children}
  </dialog>,
  document.getElementById("modal-root")
);

});

export default Modal;
