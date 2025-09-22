import '../assets/css/Notification.css';

export default function Notification() {
  return (
    <>
      <div className="bg-white px-4 py-3 shadow-md mb-2 rounded-md flex items-center">
        <img src="/notification.svg" alt="notification" className="w-5 h-5 mr-2 invert" />
        <div className="relative overflow-hidden h-5 flex-1">
          <div className="absolute animate-marquee text-gray-600 font-bold text-sm whitespace-nowrap">
            <span className='text-red-600'>[giaodich247.com]</span> Sàn Giao Dịch Ngọc Rồng Online - TeaMobi Uy Tín Số 1
          </div>
        </div>
      </div>

      <div className="bg-white px-4 py-3 shadow-md rounded-md flex items-center">
        <img src="/notification.svg" alt="notification" className="w-5 h-5 mr-2 invert" />
        <div className="relative overflow-hidden h-5 flex-1">
          <div className="absolute animate-marquee text-blue-600 font-medium text-sm whitespace-nowrap">
            [Tin mới] Tặng quà 100K cho khách hàng đăng ký mới hôm nay!
          </div>
        </div>
      </div>
    </>
  );
}
