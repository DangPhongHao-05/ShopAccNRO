import Card from "./NickCard";
import ItemsCard from "./ItemsCard";

export default function CardArticlePosted({
  myPost,
  showActions,
  showDetailButton,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 space-x-1 space-y-1">
      {myPost.map((post) =>
        post.accID ? (
          <Card
            key={post.accID}
            data={post}
            showActions={showActions}
            showDetailButton={showDetailButton}
          />
        ) : (
          <ItemsCard
            key={post.itemID}
            data={post}
            showActions={showActions}
            showDetailButton={showDetailButton}
          />
        )
      )}
    </div>
  );
}
