import Banner from "../components/Banner";
import TopRanking from "../components/TopRanking";
import Notification from "../components/Notification";
import GameServices from "../components/GameServices";
import CheckGroup from "../components/CheckGroup";

function HomePage() {
  return (
    <>
      <div className="flex flex-col md:flex-row px-4 sm:px-8 lg:px-20 xl:px-[150px] gap-5 mt-10">
        <div className="md:w-2/3 w-full">
          <Banner />
        </div>
        <div className="md:w-1/3 w-full">
          <TopRanking />
        </div>
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <Notification />
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <GameServices />
      </div>
      <div id="check-ad" className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <CheckGroup />
      </div>
    </>
  );
}

export default HomePage;
