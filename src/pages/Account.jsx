import "../components/UserInformation";
import UserInformation from "../components/UserInformation";
import LoginHistory from "../components/LoginHistory";
import HistoryRechage from "../components/HistoryRechage";

export default function Account() {
  return (
    <>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10 flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <UserInformation />
        </div>

        <div className="flex-1">
          <LoginHistory />
        </div>
      </div>

      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <HistoryRechage />
      </div>
    </>
  );
}
