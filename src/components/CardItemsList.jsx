import ItemsCard from "./ItemsCard";
export default function CardItemsList({items}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <ItemsCard key={item.ID} data={item} />
      ))}
    </div>
  );
}
