export function Card({ item }) {
  return (
    <div
      className={`relative max-w-xl ${item.className} transform transition hover:scale-105 cursor-pointer`}
    >
      <div className="p-8">
        <div className="text-2xl font-bold">{item.title}</div>
        <div className="mt-10 underline underline-offset-4 font-semibold">
          SHOP NOW +
        </div>
      </div>
      <img className="absolute top-5 left-[40%]  h-40 w-56" src={item.src} />
    </div>
  );
}
