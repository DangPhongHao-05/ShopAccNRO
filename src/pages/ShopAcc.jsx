import CardList from "../components/CardList";
import NickFilter from "../components/NickFilter";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function ShopAcc() {
  const accounts = [
    {
      ID: 1,
      img: "link-anh-1.jpg,anh.jpg,anh1.webp,anh2.wepb",
      planet: "Trái đất",
      server: "Server 1",
      earring: "Không có",
      disciple: "Không có",
      owner: "Admin",
      status: "Chưa bán",
      price: 50000,
      createdAt: "2025-08-10T10:00:00Z",
    },
    {
      ID: 2,
      img: "link-anh-2.jpg",
      planet: "Namec",
      server: "Server 2",
      earring: "Porata 1",
      disciple: "Đệ cũ",
      owner: "kH",
      status: "Chưa bán",
      price: 75000,
      createdAt: "2025-07-10T10:00:00Z",
    },

    {
      ID: 3,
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

    {
      ID: 4,
      img: "link-anh-2.jpg",
      planet: "Xayda",
      server: "Server 4",
      earring: "Porata 1",
      disciple: "Đệ Ma bư",
      owner: "khách",
      status: "Bảo trì",
      price: 75000,
      createdAt: "2025-08-11T15:00:00Z",
    },
    {
      ID: 1019,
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
      ID: 211,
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
      ID: 392,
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

    {
      ID: 184,
      img: "link-anh-2.jpg",
      planet: "Xayda",
      server: "Server 4",
      earring: "Porata 1",
      disciple: "Đệ Ma bư",
      owner: "khách",
      status: "Bảo trì",
      price: 75000,
      createdAt: "2025-08-11T15:00:00Z",
    },
    {
      ID: 1000,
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
      ID: 999,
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
      ID: 322,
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

    {
      ID: 178,
      img: "link-anh-2.jpg",
      planet: "Xayda",
      server: "Server 4",
      earring: "Porata 1",
      disciple: "Đệ Ma bư",
      owner: "khách",
      status: "Bảo trì",
      price: 75000,
      createdAt: "2025-08-11T15:00:00Z",
    },
    {
      ID: 98,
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
      ID: 92,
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
      ID: 10,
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

    {
      ID: 123,
      img: "link-anh-2.jpg",
      planet: "Xayda",
      server: "Server 4",
      earring: "Porata 1",
      disciple: "Đệ Ma bư",
      owner: "khách",
      status: "Bảo trì",
      price: 75000,
      createdAt: "2025-08-11T15:00:00Z",
    },
  ];

  const [searchParams, setSearchParams] = useSearchParams();

  // Đọc giá trị từ URL khi load trang
  const [filterPrice, setFilterPrice] = useState(
    searchParams.get("price") || ""
  );
  const [filterServer, setFilterServer] = useState(
    searchParams.get("server") || ""
  );
  const [filterOwner, setFilterOwner] = useState(
    searchParams.get("owner") || ""
  );
  const [filterPlant, setFilterPlant] = useState(
    searchParams.get("plant") || ""
  );
  const [accountsSort, setaccountsSort] = useState(
    searchParams.get("sort") || "new"
  );
  const [filterEarring, setFilterEarring] = useState(
    searchParams.get("earring") || ""
  );
  const [filterDisciple, setFilterDisciple] = useState(
    searchParams.get("disciple") || ""
  );

  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page")) || 1
  );

  const itemsPerPage = 2;

  // Mỗi khi filter hoặc page thay đổi → cập nhật URL
  useEffect(() => {
    const params = {};

    if (filterPrice) params.price = filterPrice;
    if (filterServer) params.server = filterServer;
    if (filterOwner) params.owner = filterOwner;
    if (filterPlant) params.plant = filterPlant;
    if (accountsSort) params.sort = accountsSort;
    if (filterEarring) params.earring = filterEarring;
    if (filterDisciple) params.disciple = filterDisciple;

    params.page = currentPage;

    setSearchParams(params);
  }, [
    filterPrice,
    filterServer,
    filterOwner,
    filterPlant,
    accountsSort,
    filterEarring,
    filterDisciple,
    currentPage,
    setSearchParams,
  ]);

  // Lọc dữ liệu
  const filteredAccounts = accounts
    .filter((acc) => {
      if (filterServer && acc.server !== filterServer) return false;
      if (filterPrice) {
        const [min, max] = filterPrice.split("-").map(Number);
        if (acc.price < min || acc.price > max) return false;
      }
      if (filterServer && acc.server !== filterServer) return false;
      //   if (filterOwner && acc.owner !== filterOwner) return false;
      if (acc.owner !== "Admin") return false;
      if (filterPlant && acc.planet !== filterPlant) return false;
      if (filterEarring && acc.earring !== filterEarring) return false;
      if (filterDisciple && acc.disciple !== filterDisciple) return false;
      return true;
    })
    .sort((a, b) => {
      switch (accountsSort) {
        case "new":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "old":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "lowPrice":
          return a.price - b.price;
        case "highPrice":
          return b.price - a.price;
        default:
          return 0;
      }
    });

  // Tính phân trang
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentAccounts = filteredAccounts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);

  const renderPagination = () => {
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages.map((num) => (
      <button
        key={num}
        onClick={() => setCurrentPage(num)}
        className={`px-4 py-2 rounded border ${
          currentPage === num
            ? "bg-blue-500 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        {num}
      </button>
    ));
  };

  return (
    <>
      <div className="py-5 text-center text-3xl font-bold">
        <p>Shop acc Ngọc rồng online - TeaMobi</p>
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10 max-w-full overflow-x-hidden">
        <NickFilter
          filterPrice={filterPrice}
          setFilterPrice={setFilterPrice}
          allowedOwners={["Admin"]}
          filterServer={filterServer}
          setFilterServer={setFilterServer}
          filterOwner={filterOwner}
          setFilterOwner={setFilterOwner}
          filterPlant={filterPlant}
          setFilterPlant={setFilterPlant}
          accountsSort={accountsSort}
          setaccountsSort={setaccountsSort}
          filterEarring={filterEarring}
          setFilterEarring={setFilterEarring}
          filterDisciple={filterDisciple}
          setFilterDisciple={setFilterDisciple}
        />
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <CardList
          accounts={currentAccounts}
          showActions={false}
          showAdmin={true}
          showDetailButton={false}
        />
        <div className="flex justify-center mt-6 gap-2">
          {renderPagination()}
        </div>
      </div>
    </>
  );
}
