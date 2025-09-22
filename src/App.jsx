import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AccOverview from "./pages/AccOverview";
import AccDetails from "./pages/AccDetails";
import ScrollToCheckGroup from "./components/ScrollToCheckGroup";
import NickHistory from "./pages/NickHistory";
import Header from "./components/Header";
import Recharge from "./pages/Recharge";
import Account from "./pages/Account";
import Post from "./pages/Post";
import ItemsOverview from "./pages/ItemsOverview";
import ItemDetails from "./pages/ItemDetails";
import ShopAcc from "./pages/ShopAcc";
import Login from "./pages/Login";
import Register from "./pages/Register";
function App() {
  return (
    <>
      <Header/>
      <ScrollToCheckGroup />
      <Routes>
        <Route path="/" element={<Navigate to="/trang-chu" replace />} />
        <Route path="/trang-chu" element={<HomePage />} />
        <Route path="/dich-vu/shop-acc" element={<ShopAcc/>}/>
        <Route path="/dich-vu/nick-ngoc-rong" element={<AccOverview />} />
        <Route path="/dich-vu/vat-pham" element={<ItemsOverview/>}/>
        <Route path="/dich-vu/dang-bai" element={<Post/>}/>
        <Route path="/nick-ngoc-rong/chi-tiet/:id" element={<AccDetails />} />
        <Route path="/vat-pham/chi-tiet/:id" element={<ItemDetails/>}/>
        <Route path="/lich-su-mua-nick" element={<NickHistory/>}/>
        <Route path="/nap-tien" element={<Recharge/>}/>
        <Route path="/tai-khoan" element={<Account/>}/>
        <Route path="/dang-nhap" element={<Login/>}/>
        <Route path="/dang-ky" element={<Register/>}/>
      </Routes>
    </>
  );
}

export default App;
