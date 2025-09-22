export default function NickFilter({
  filterPrice,
  setFilterPrice,
  filterServer,
  setFilterServer,
  filterOwner,
  setFilterOwner,
  allowedOwners = [],
  filterPlant,
  setFilterPlant,
  accountsSort,
  setaccountsSort,
  filterEarring,
  setFilterEarring,
  filterDisciple,
  setFilterDisciple,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
      <div className="rounded-md">
        <label
          htmlFor="filterPrice"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Chọn mức giá:
        </label>
        <select
          id="filterPrice"
          value={filterPrice}
          onChange={(e) => setFilterPrice(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          <option value="0-100000">Dưới 100.000đ</option>
          <option value="100000-200000">100.000đ - 200.000đ</option>
          <option value="200000-500000">200.000đ - 500.000đ</option>
          <option value="500000-1000000">500.000đ - 1.000.000đ</option>
          <option value="1000000-2000000">1.000.000đ - 2.000.000đ</option>
          <option value="2000000-5000000">2.000.000đ - 5.000.000đ</option>
          <option value="5000000-10000000">5.000.000đ - 10.000.000đ</option>
          <option value="10000000-999999999">Trên 10.000.000đ</option>
        </select>
      </div>

      <div className="rounded-md">
        <label
          htmlFor="filterServer"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Máy chủ:
        </label>
        <select
          id="filterServer"
          value={filterServer}
          onChange={(e) => setFilterServer(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          <option value="Server 1">Server 1</option>
          <option value="Server 2">Server 2</option>
          <option value="Server 3">Server 3</option>
          <option value="Server 4">Server 4</option>
          <option value="Server 5">Server 5</option>
          <option value="Server 6">Server 6</option>
          <option value="Server 7">Server 7</option>
          <option value="Server 8">Server 8</option>
          <option value="Server 9">Server 9</option>
          <option value="Server 10">Server 10</option>
          <option value="Server 11">Server 11</option>
        </select>
      </div>

      {/* <div className="rounded-md">
        <label
          htmlFor="filterOwner"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Chủ sở hữu:
        </label>
        <select
          id="filterOwner"
          value={filterOwner}
          onChange={(e) => setFilterOwner(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">Tất cả</option>
          <option value="Admin">Admin</option>
          <option value="CTV">CTV</option>
          <option value="khách">Khách</option>
        </select>
      </div> */}

      <div>
        <label htmlFor="owner">Chủ sở hữu</label>
        <select
          id="owner"
          value={filterOwner}
          onChange={(e) => setFilterOwner(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          {allowedOwners.map((owner) => (
            <option key={owner} value={owner}>
              {owner}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-md">
        <label
          htmlFor="filterPlant"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Hành tinh:
        </label>
        <select
          id="filterPlant"
          value={filterPlant}
          onChange={(e) => setFilterPlant(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          <option value="Xayda">Xayda</option>
          <option value="Namec">Namec</option>
          <option value="Trái đất">Trái đất</option>
        </select>
      </div>

      <div className="rounded-md">
        <label htmlFor="accountsSort">Sắp xếp theo</label>
        <select
          id="accountsSort"
          value={accountsSort}
          onChange={(e) => setaccountsSort(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="new">Mới nhất</option>
          <option value="old">Cũ nhất</option>
          <option value="lowPrice">Giá thấp → cao</option>
          <option value="highPrice">Giá cao → thấp</option>
        </select>
      </div>

      <div className="rounded-md">
        <label
          htmlFor="filterEarring"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Bông tai:
        </label>
        <select
          id="filterEarring"
          value={filterEarring}
          onChange={(e) => setFilterEarring(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          <option value="Không có">Không có</option>
          <option value="Porata 1">Porata cấp 1</option>
          <option value="Porata 2">Porata cấp 2</option>
          <option value="Porata 3">Porata cấp 3</option>
        </select>
      </div>

      <div className="rounded-md">
        <label
          htmlFor="filterDisciple"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Đệ tử:
        </label>
        <select
          id="filterDisciple"
          value={filterDisciple}
          onChange={(e) => setFilterDisciple(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-1"
        >
          <option value="">-- Tất cả --</option>
          <option value="Không có">Không có</option>
          <option value="Đệ cũ">Đệ cũ</option>
          <option value="Đệ mới">Đệ mới</option>
          <option value="Đệ Ma bư">Đệ Ma bư</option>
        </select>
      </div>

      <button
        onClick={() => {
          setFilterPrice("");
          setFilterServer("");
          setFilterOwner("");
          setFilterPlant("");
          setaccountsSort("new");
          setFilterEarring("");
          setFilterDisciple("");
        }}
        className="bg-gray-300 hover:bg-gray-400 text-black p-1 rounded-md font-bold"
      >
        Reset bộ lọc
      </button>
    </div>
  );
}
