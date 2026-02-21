import { HiOutlineX } from "react-icons/hi";
import useOutsideClick from "../hooks/useOutsideClick";

function Modal({ open, onClose, title, children }) {
  const ref = useOutsideClick(onClose);

  return (
    open && (
      <div className="bg-secondary-800/30 fixed top-0 left-0 z-50 h-screen w-full backdrop-blur-sm">
        <div
          ref={ref}
          className="bg-secondary-0 fixed top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg p-4 shadow-lg transition-all duration-500 ease-out md:max-w-lg"
        >
          <div className="border-b-secondary-300 mb-6 flex items-center justify-between border-b pb-2">
            <p className="text-lg font-bold text-primary-900 mb-2">{title}</p>

            <button onClick={onClose}>
              <HiOutlineX className="text-secondary-700 icon" />
            </button>
          </div>

          {children}
        </div>
      </div>
    )
  );
}

export default Modal;
