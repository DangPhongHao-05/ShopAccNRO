import CardItemsList from "../components/CardItemsList";
import ItemsFilter from "../components/ItemsFilter";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function ItemsOverview() {
  const items = [
    {
      ID: 1,
      img: "xxxxx.jpg",
      planet: "Xayda",
      typeEquip: "Áo",
      server: "Server 1",
      numberStar: "9",
      typeStar: "HP",
      owner: "CTV",
      status: "Bảo trì",
      price: 999999,
      createdAt: "2025-08-12T08:00:00Z",
    },

    {
      ID: 2,
      img: "xxxxx.jpg",
      planet: "Namec",
      typeEquip: "Quần",
      server: "Server 1",
      numberStar: "3",  
      typeStar: "DMG",
      owner: "CTV",
      status: "Bảo trì",
      price: 999999999,
      createdAt: "2024-08-12T08:00:00Z",
    },

    {
      ID: 3,
      img: "xxxxx.jpg",
      planet: "saiyan",
      typeEquip: "shirt",
      server: "Server 1",
      numberStar: "3",
      typeStar: "HP",
      owner: "CTV",
      status: "Bảo trì",
      price: 999999999,
      createdAt: "2025-03-12T08:00:00Z",
    },

    {
      ID: 4,
      img: "xxxxx.jpg",
      planet: "saiyan",
      typeEquip: "shirt",
      server: "Server 1",
      numberStar: "3",
      typeStar: "HP/30s",
      owner: "CTV",
      status: "Bảo trì",
      price: 999999999,
      createdAt: "2025-08-11T08:00:00Z",
    },
  ];

  const [searchParams, setSearchParams] = useSearchParams();

  // Đọc giá trị từ URL khi load trang
  const [filterPriceItem, setFilterPriceItem] = useState(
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
  const [itemSort, setItemSort] = useState(searchParams.get("sort") || "new");

  const [typeEquip, setTypeEquip] = useState(
    searchParams.get("typeEquip") || ""
  );

  const [filterNumberStar, setFilterNumberStar] = useState(
    searchParams.get("numberStar") || ""
  );

  const [filterTypeStar, setFilterTypeStar] = useState(
    searchParams.get("typeStar") || ""
  );

  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page")) || 1
  );

  const itemsPerPage = 2;

  // Mỗi khi filter hoặc page thay đổi → cập nhật URL
  useEffect(() => {
    const params = {};

    if (filterPriceItem) params.price = filterPriceItem;
    if (filterServer) params.server = filterServer;
    if (filterOwner) params.owner = filterOwner;
    if (filterPlant) params.plant = filterPlant;
    if (itemSort) params.sort = itemSort;
    if (typeEquip) params.typeEquip = typeEquip;
    if (filterNumberStar) params.numberStar = filterNumberStar;
    if (filterTypeStar) params.typeStar = filterTypeStar;

    params.page = currentPage;

    setSearchParams(params);
  }, [
    filterPriceItem,
    filterServer,
    filterOwner,
    filterPlant,
    itemSort,
    typeEquip,
    filterNumberStar,
    filterTypeStar,
    currentPage,
    setSearchParams,
  ]);

  // Lọc dữ liệu
  const filteredItems = items
    .filter((item) => {
      if (filterPriceItem) {
        const [min, max] = filterPriceItem.split("-").map(Number);
        console.log("Filtering price:", item.price, "min:", min, "max:", max);
        if (item.price < min || item.price > max) return false;
      }
      if (filterServer && item.server !== filterServer) return false;
      if (filterOwner && item.owner !== filterOwner) return false;
      if (filterPlant && item.planet !== filterPlant) return false;
      if (typeEquip && item.typeEquip !== typeEquip) return false;
      if (filterNumberStar && item.numberStar !== filterNumberStar)
        return false;
      if (filterTypeStar && item.typeStar !== filterTypeStar) return false;
      return true;
    })
    .sort((a, b) => {
      switch (itemSort) {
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
  const currentItems = filteredItems.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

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
        <p>Vật phẩm Ngọc rồng online - TeaMobi</p>
      </div>

      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10 max-w-full overflow-x-hidden">
        <ItemsFilter
          filterPriceItem={filterPriceItem}
          setFilterPriceItem={setFilterPriceItem}
          filterServer={filterServer}
          setFilterServer={setFilterServer}
          filterOwner={filterOwner}
          setFilterOwner={setFilterOwner}
          filterPlant={filterPlant}
          setFilterPlant={setFilterPlant}
          itemSort={itemSort}
          setItemSort={setItemSort}
          typeEquip={typeEquip}
          setTypeEquip={setTypeEquip}
          filterNumberStar={filterNumberStar}
          setFilterNumberStar={setFilterNumberStar}
          filterTypeStar={filterTypeStar}
          setFilterTypeStar={setFilterTypeStar}
        />
      </div>

      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <CardItemsList items={currentItems} />
        <div className="flex justify-center mt-6 gap-2">
          {renderPagination()}
        </div>
      </div>
    </>
  );
}
