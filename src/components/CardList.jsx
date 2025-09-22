import Card from "./NickCard";

export default function CardList({ accounts }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {accounts.map((acc) => (
        <Card key={acc.ID} data={acc} />
      ))}
    </div>
  );
}

