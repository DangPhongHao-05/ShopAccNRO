export default function Recharge() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
        {/* Thông tin chuyển khoản */}
        <div className="bg-[#006f00] text-white max-w-96 relative">
          <div className="bg-gray-100 flex items-center justify-center max-w-96">
            <img src="/vcb.png" alt="Vietcombank" className="w-80 " />
          </div>

          <div className="space-y-2 mx-4 text-lg font-medium">
            <div className="flex justify-between mt-4">
              <p>Vietcombank:</p>
              <p>0123456</p>
            </div>
            <div className="flex justify-between">
              <p>Chủ TK:</p>
              <p>DANG PHONG HAO</p>
            </div>
            <div className="flex justify-between">
              <p>Nội dung:</p>
              <p>Naptien DPH</p>
            </div>
          </div>

          <div className="m-7">
            <p className="text-center mb-4">Nhập đúng nội dung tiền sẽ cộng vào tài khoản sau vài phút</p>
            <img src="/QR_code.jpg" alt="qrcode" />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-2xl font-bold text-red-600">Liên hệ hỗ trợ nhanh:</p>
          <p className="text-lg font-medium">- Hiện tại trang web được quản lý bởi 1 thành viên. Nên tiền cộng vào tài khoản có thể bị chậm trễ.</p>
          <p className="text-lg font-medium">- Vui lòng liên hệ với chủ shop qua <span className="text-xl font-bold text-[#006f00]">Zalo: 0989374254</span> để được hỗ trợ nhanh chóng.</p>
          <p className="text-lg font-medium">- Nội dung: <span className="text-xl font-bold text-[#006f00]">Tài khoản [Tên đăng nhập] - Đã nạp [số tiền]</span></p>
          <p className="text-lg font-medium text-pink-600">- Xin lỗi vì sự bất tiện này!!!</p>
        </div>
      </div>
    </div>
  );
}
