import { Card } from "./Card";
export function NewArrivalsSection({ items }) {
  return (
    <div className="bg-green-500  mt-20">
      <div className="flex-center">
        <div className="bg-[url('./assets/lines.png')] bg-center text-4xl font-extrabold">
          New ARRIVALS
        </div>
      </div>
      <div className="justify-between mt-10 grid grid-cols-1 gap-y-24 gap-x-6 md:grid-cols-2 xl:grid-cols-[repeat(3,25%)]">
        {items.map((item) => {
          return <Card key={item.id} item={item} />;
        })}
      </div>
    </div>
  );
}
