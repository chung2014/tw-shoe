import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { Nav } from "./components/Nav";
import { NewArrivalsSection } from "./components/NewArrivalSections";
import { ShoeDetail } from "./components/ShoeDetail";
import { Sidebar } from "./components/Sidebar";
import { SHOE_LIST } from "./constant";
import { CartItem } from "./components/CartItem";
import { Cart } from "./components/Cart";
import { BiMoon, BiSun } from "react-icons/bi";

const FAKE_CART_ITEMS = SHOE_LIST.map((shoe) => {
  return {
    product: shoe,
    qty: 1,
    size: 44,
  };
});

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentShoe, setCurrentShoe] = useState(SHOE_LIST[0]);
  const [cartItems, setCarItems] = useState([]);

  console.log("*** cartItems", cartItems);

  useEffect(() => {
    const isDarkMode = localStorage.getItem("is_dark_mode");
    if (isDarkMode === "true") {
      window.document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    window.document.documentElement.classList.toggle("dark");
    localStorage.setItem(
      "is_dark_mode",
      window.document.documentElement.classList.contains("dark"),
    );
  };

  const removeFormCart = (productId) => {
    const updatedCardItems = [...cartItems].filter(
      (item) => item.product.id !== productId,
    );
    setCarItems(updatedCardItems);
  };

  const addToCart = (product, qty, size) => {
    if (qty && size) {
      const updatedCardItems = [...cartItems];
      const existingItemIndex = cartItems.findIndex(
        (item) => item.product.id === product.id,
      );
      if (existingItemIndex > -1) {
        updatedCardItems[existingItemIndex].qty = qty;
        updatedCardItems[existingItemIndex].size = size;
      } else {
        updatedCardItems.push({ product, qty, size });
      }

      setCarItems(updatedCardItems);
    }
  };

  return (
    <div className="animate-fadeIn dark:bg-night p-10 xl:px-24">
      <Nav onClickShoppingBtn={() => setIsSidebarOpen(true)} />
      <ShoeDetail shoe={currentShoe} onClickAdd={addToCart} />
      <NewArrivalsSection items={SHOE_LIST} onClickCard={setCurrentShoe} />
      <Sidebar
        isOpen={isSidebarOpen}
        onClickClose={() => setIsSidebarOpen(false)}
      >
        <Cart cartItems={cartItems} onClickTrash={removeFormCart} />
      </Sidebar>
      <div className="fixed right-4 bottom-4">
        <button
          onClick={toggleDarkMode}
          className="bg-night-50 dark:text-night rounded-full px-4 py-2 text-white shadow-lg dark:bg-white"
        >
          <BiSun className="hidden dark:block" />
          <BiMoon className="dark:hidden" />
        </button>
      </div>
    </div>
  );
}
