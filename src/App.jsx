import { Card } from "./components/Card";
import { Nav } from "./components/Nav";
import { NewArrivalsSection } from "./components/NewArrivalSections";
import { ShoeDetail } from "./components/ShoeDetail";
import { SHOE_LIST } from "./constant";

export default function App() {
  return (
    <div className="animate-fadeIn p-10 xl:px-24">
      <Nav />
      <ShoeDetail />
      <NewArrivalsSection items={SHOE_LIST} />
    </div>
  );
}
