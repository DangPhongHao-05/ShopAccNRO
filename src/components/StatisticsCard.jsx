export default function StatisticsCard({ title, value, buttonText, onButtonClick }) {
  return (
    <div className="bg-[#2b0000] text-white rounded-lg p-4 flex justify-between items-center min-w-[220px]">
      <div>
        <div className="text-sm">{title}</div>
        <div className="font-bold">{value}</div>
      </div>
      {buttonText && (
        <button
          onClick={onButtonClick}
          className="bg-[#d18800] text-white px-3 py-1 rounded hover:bg-[#b87500] text-sm"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}
