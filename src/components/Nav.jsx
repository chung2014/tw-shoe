import { useState } from "react";
import { TbShoppingBag } from "react-icons/tb";
import NikeLogo from "../assets/nike-logo.svg?react";
import { RxHamburgerMenu } from "react-icons/rx";

const ROUTES = ["Home", "About", "Services", "Pricing", "Contact"];

export function Nav({ onClickShoppingBtn }) {
  const [isMobileMenuShown, setIsMobileMenuShown] = useState(false);

  return (
    <nav className="z-10 relative flex flex-wrap justify-between items-center ">
      {/* Logo */}
      <a href="#">
        <NikeLogo className="h-20 w-20" />
      </a>

      {/* Burger button */}
      <button
        onClick={() => setIsMobileMenuShown(!isMobileMenuShown)}
        className="lg:hidden hover:bg-gray-100 rounded-lg p-2 focus:ring-2 focus:ring-gray-200"
      >
        <RxHamburgerMenu size={25} />
      </button>

      {/* Menu list */}
      <div
        className={`${!isMobileMenuShown && "hidden"} w-full lg:w-auto lg:block`}
      >
        <ul className="lg:space-x-8 flex flex-col lg:flex-row bg-gray-50 text-lg border lg:border-none border-gray-50 lg:bg-transparent rounded-lg p-4">
          {ROUTES.map((route, idx) => {
            return (
              <li
                className={`lg:hover:text-blue-500 lg:hover:bg-transparent rounded px-3 py-2 cursor-pointer ${idx == 0 ? "bg-blue-500 lg:bg-transparent text-white lg:text-blue-500" : "hover:bg-gray-100"} ${idx >= 3 && "lg:text-white"}`}
                key={route}
              >
                {route}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Cart button */}
      <div
        onClick={onClickShoppingBtn}
        className="fixed lef-4 bottom-4 lg:static lg:mr-8"
      >
        <div className="cursor-pointer flex-center h-12 w-12  rounded-full bg-white shadow-md">
          <TbShoppingBag />
        </div>
      </div>
    </nav>
  );
}
