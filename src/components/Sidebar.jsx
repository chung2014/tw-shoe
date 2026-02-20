export function Sidebar({ children, isOpen, onClickClose }) {
  return (
    <div>
      <div
        className={`dark:bg-night overflow-y-auto p-5 ${isOpen ? "translate-x-0" : "translate-x-full"} fixed top-0 right-0 z-50 h-full w-full transform bg-white transition duration-300 md:w-[50%] lg:w-[35%]`}
      >
        <button
          onClick={onClickClose}
          className="absolute top-4 right-4 p-2 font-bold text-black"
        >
          X
        </button>
        {children}
      </div>
      {isOpen && (
        <div
          onClick={onClickClose}
          className="fixed top-0 left-0 z-20 h-full w-full bg-black opacity-50"
        ></div>
      )}
    </div>
  );
}
