import HistoryCard from "../components/HistoryCard";
import PurchaseHistory from "../components/PurchaseHistory";

export default function NickHistory() {
  return (
    <>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-5">
        <HistoryCard />
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-5">
        <PurchaseHistory />
      </div>
    </>
  );
}
