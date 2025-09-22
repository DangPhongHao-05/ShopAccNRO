import { useState } from "react";
import ButtonCheckGroup from "./ButtonCheckGroup.jsx";

const services = [
  {
    id: "GR1",
    groupUrl: "https://www.facebook.com/groups/kingoroot",
    name: "Ngọc rồng oline Sv5 Kingoroot (Nrosv5)",
    Server: "Server 5",
    fbUrl: "https://www.facebook.com/zellers.97",
    owner: "Nguyễn Phi",
    image: "link-to-your-image1.jpg",
  },
  {
    id: "GR2",
    groupUrl: "https://www.facebook.com/groups/kingoroot",
    name: "Ngọc rồng oline Sv5 Kingoroot (Nrosv5)",
    Server: "Server 5",
    fbUrl: "https://www.facebook.com/zellers.97",
    owner: "Nguyễn Phi",
    image: "link-to-your-image2.jpg",
  },
  {
    id: "GR3",
    groupUrl: "https://www.facebook.com/groups/kingoroot",
    name: "Ngọc rồng oline Sv5 Kingoroot (Nrosv5)",
    Server: "Server 4",
    fbUrl: "https://www.facebook.com/zellers.97",
    owner: "Nguyễn Phi",
    image: "link-to-your-image3.jpg",
  },
  {
    id: "GR4",
    groupUrl: "https://www.facebook.com/groups/kingoroot",
    name: "Ngọc rồng oline Sv5 Kingoroot (Nrosv5)",
    Server: "Server 5",
    fbUrl: "https://www.facebook.com/zellers.97",
    owner: "Nguyễn Phi",
    image: "link-to-your-image3.jpg",
  },
];

export default function CheckGroup() {
  const [selectedFilter, setSelectedFilter] = useState("");
  const uniqueServers = [...new Set(services.map((item) => item.Server))];
  const filteredServices = selectedFilter
    ? services.filter((s) => s.Server == selectedFilter)
    : services;
  return (
    <>
      <div className="text-center font-bold text-2xl mb-10">
        CÁC GROUP NGỌC RỒNG ONLINE UY TÍN ALL SERVERS
      </div>
      <div className="mb-4">
        <label className="font-bold mr-2 ml-3">Bộ lọc:</label>
        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          className="border rounded px-2 py-1 text-sm sm:text-base"
        >
          <option value="">Tất cả</option>
          {uniqueServers.map((server) => (
            <option key={server} value={server}>
              {server}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
        {filteredServices.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center bg-gray-100 rounded-lg shadow-md w-full max-w-72 border border-gray-500"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full aspect-[16/9] object-cover mb-2 rounded"
            />
            <div className="font-bold mb-2 text-xl text-center px-2">
              {item.name}
            </div>
            <div className="font-bold mb-2 text-base">
              Boss:{" "}
              <a
                href={item.fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-red-600 no-underline"
              >
                {item.owner}
              </a>
            </div>

            <div className="font-bold mb-2 text-base">
              <ButtonCheckGroup groupUrl={item.groupUrl} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
