import AccPost from "../components/AccPost";
import ItemsPost from "../components/ItemsPost";
import ArticlePosted from "../components/ArticlePosted";
export default function Post() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-5">
      <div className="mb-2"> 
        <div className="mb-2"><AccPost /></div>
        <div><ItemsPost /></div>
      </div>

      <div>
        <ArticlePosted/>
      </div>
    </div>
  );
}
