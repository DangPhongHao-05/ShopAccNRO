import CardArticlePosted from "./CardArticlePosted";

export default function ArticlePosted() {
  const posts = [
    {
      userID: 1,
      accID: 1,
      img: "link-anh-1.jpg,anh.jpg,anh1.webp,anh2.wepb",
      planet: "Trái đất",
      server: "Server 1",
      earring: "Không có",
      disciple: "Không có",
      owner: "CTV",
      status: "Chưa bán",
      price: 50000,
      createdAt: "2025-08-10T10:00:00Z",
    },
    {
      userID: 1,
      accID: 2,
      img: "link-anh-2.jpg",
      planet: "Namec",
      server: "Server 2",
      earring: "Porata 1",
      disciple: "Đệ cũ",
      owner: "khách",
      status: "Chưa bán",
      price: 75000,
      createdAt: "2025-07-10T10:00:00Z",
    },
    {
      userID: 1,
      accID: 3,
      img: "link-anh-2.jpg",
      planet: "Namec",
      server: "Server 3",
      earring: "Porata 2",
      disciple: "Đệ mới",
      owner: "CTV",
      status: "Bảo trì",
      price: 999999999,
      createdAt: "2025-08-12T08:00:00Z",
    },
  ];

  // 🟢 Lọc theo userID (ví dụ userID = 1)
  const myPosts = posts.filter((post) => post.userID === 1);
  

  return (
    <div className="max-w-3xl bg-white rounded-lg">
      <p className="text-lg font-semibold p-3">Bài viết đã đăng</p>
      <hr className="border-black mx-3 mb-3" />

      <CardArticlePosted
        myPost={myPosts}
        showActions={true}
        showDetailButton={false}
      />
    </div>
  );
}
