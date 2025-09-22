  export default function ItemsFilter({
    filterPriceItem,
    setFilterPriceItem,
    filterServer,
    setFilterServer,
    filterOwner,
    setFilterOwner,
    filterPlant,
    setFilterPlant,
    itemSort,
    setItemSort,
    typeEquip,
    setTypeEquip,
    filterNumberStar,
    setFilterNumberStar,
    filterTypeStar,
    setFilterTypeStar,
  }) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="rounded-md">
          <label
            htmlFor="filterPriceItem"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Chọn mức giá:
          </label>
          <select
            id="filterPriceItem"
            value={filterPriceItem}
            onChange={(e) => setFilterPriceItem(e.target.value)}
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
            <option value="Server 1">1 Sao</option>
            <option value="Server 2">2 Sao</option>
            <option value="Server 3">3 Sao</option>
            <option value="Server 4">4 Sao</option>
            <option value="Server 5">5 Sao</option>
            <option value="Server 6">6 Sao</option>
            <option value="Server 7">7 Sao</option>
            <option value="Server 8">8 Sao</option>
            <option value="Server 9">9 Sao</option>
            <option value="Server 10">10 Sao</option>
            <option value="Server 11">11 Sao</option>
            <option value="Server 12">12 Sao</option>
            <option value="Server 13">13 Sao</option>
            <option value="vip2">Vip 2</option>
            <option value="lsv">Liên server</option>
            <option value="super1">Super 1</option>
            <option value="super2">Super 2</option>
          </select>
        </div>

        <div className="rounded-md">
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
            <option value="">-- Tất cả --</option>
            <option value="CTV">CTV</option>
            <option value="khách">Khách</option>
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
          <label htmlFor="itemsSort">Sắp xếp theo</label>
          <select
            id="itemsSort"
            value={itemSort}
            onChange={(e) => setItemSort(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-1"
          >
            <option value="new">Mới nhất</option>
            <option value="old">Cũ nhất</option>
            <option value="lowPrice">Giá thấp → cao</option>
            <option value="highPrice">Giá cao → thấp</option>
          </select>
        </div>

        <div className="rounded-md">
          <label htmlFor="typeEquip">Loại trang bị</label>
          <select
            name="typeEquip"
            id="typeEquip"
            value={typeEquip}
            onChange={(e) => setTypeEquip(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-1"
          >
            <option value="">-- Tất cả --</option>
            <option value="Áo">Áo</option>
            <option value="Quần">Quần</option>
            <option value="Găng">Găng</option>
            <option value="Giày">Giày</option>
            <option value="Rada">Rada</option>
            <option value="Set">Set đồ</option>
          </select>
        </div>

        <div className="rounded-md">
          <label htmlFor="numberStar">Số sao pha lê</label> 
          <select
            name="numberStar"
            id="numberStar"
            value={filterNumberStar}
            onChange={(e) => setFilterNumberStar(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-1"
          >
            <option value="">-- Tất cả --</option>
            <option value="0">0 sao pha lê (zin)</option>
            <option value="1">1 sao pha lê</option>
            <option value="2">2 sao pha lê</option>
            <option value="3">3 sao pha lê</option>
            <option value="4">4 sao pha lê</option>
            <option value="5">5 sao pha lê</option>
            <option value="6">6 sao pha lê</option>
            <option value="7">7 sao pha lê</option>
            <option value="8">8 sao pha lê</option>
            <option value="9">9 sao pha lê</option>
          </select>
        </div>

        <div className="rounded-md">
          <label htmlFor="typeStar">Loại sao pha lê</label>
          <select
            name="typeStar"
            id="typeStar"
            value={filterTypeStar}
            onChange={(e) => setFilterTypeStar(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-1"
          >
            <option value="">-- Tất cả --</option>
            <option value="HP">HP</option>
            <option value="KI">KI</option>
            <option value="HP/30s">HP/30s</option>
            <option value="KI/30s">KI/30s</option>
            <option value="DMG">DMG (sức đánh)</option>
            <option value="ARMOR">ARMOR (giáp)</option>
            <option value="DODGE">DODGE (né)</option>
            <option value="BS">BS (hút HP)</option>
            <option value="MS">MS (hút KI)</option>
            <option value="EXP">EXP (TNSM)</option>
            <option value="COIN">COIN (vàng)</option>
            <option value="SB">SB (phản sát thương)</option>
            <option value="MAP">MAP (xuyên giáp chưởng)</option>
            <option value="PAP">PAP (xuyên giáp cận chiến)</option>
          </select>
        </div>

        <button
          onClick={() => {
            setFilterPriceItem("");
            setFilterServer("");
            setFilterOwner("");
            setFilterPlant("");
            setItemSort("new");
            setTypeEquip("");
            setFilterNumberStar("");
            setFilterTypeStar("");
          }}
          className="bg-gray-300 hover:bg-gray-400 text-black p-1 rounded-md font-bold"
        >
          Reset bộ lọc
        </button>
        
      </div>
    );
  }
