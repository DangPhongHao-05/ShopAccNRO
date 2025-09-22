import { useLocation, useParams } from "react-router-dom";
import OwnerInformation from "../components/OwnerInformation";
import ImagesInfo from "../components/ImagesInfo";
import { useState, useEffect } from "react";
import ItemInformation from "../components/ItemInfomation";

export default function ItemDetails() {
  const { state } = useLocation();
  const { id } = useParams();
  const [account, setAccount] = useState(state || null);

  const users = [
    {
      userID: 1,
      accID: 1,
      username: "Đặng Phong Hào",
      avatar: "xxx.webp",
      role: "Admin",
      ADgroup: "AD100 Kingoroot Sv5",
      rating: 5,
      listed: 120,
      sold: 85,
      available: 35,
    },

    {
      userID: 2,
      accID: 2,
      username: "Đặng Phong Hào",
      avatar: "xxx.webp",
      role: "CTV",
      ADgroup: "AD100 Kingoroot Sv5",
      rating: 4,
      listed: 120,
      sold: 85,
      available: 35,
    },

    {
      userID: 3,
      accID: 3,
      username: "Đặng Phong Hào",
      avatar: "xxx.webp",
      role: "KH",
      ADgroup: "Khách hàng",
      rating: 4.5,
      listed: 120,
      sold: 85,
      available: 35,
    },

    {
      userID: 4,
      accID: 4,
      username: "Đặng Phong Hào",
      avatar: "xxx.webp",
      role: "KH",
      ADgroup: "Khách hàng",
      rating: 3,
      listed: 120,
      sold: 85,
      available: 35,
    },
  ];

  useEffect(() => {
    if (!account && id) {
      fetch(`/api/accounts/${id}`)
        .then((res) => res.json())
        .then((data) => setAccount(data))
        .catch((err) => console.error(err));
    }
  }, [id, account]);

  if (!account) return <p>Đang tải...</p>;

  return (
    <>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <ItemInformation data={account} />
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <OwnerInformation
          user={users.find((u) => String(u.accID) === String(account.ID))}
        />
      </div>
      <div className="px-4 sm:px-8 lg:px-20 xl:px-[150px] mt-10">
        <ImagesInfo images={account.img}/>
      </div>
    </>
  );
}
