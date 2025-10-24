export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Du Lịch Việt Nam</h3>
            <p className="text-sm opacity-80">Khám phá vẻ đẹp tự nhiên và văn hóa phong phú của Việt Nam</p>
            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">Liên Hệ:</p>
              <a href="tel:0964873431" className="text-sm opacity-80 hover:opacity-100 transition">
                📱 0964873431
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Điểm Đến</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Hạ Long
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Sapa
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Hội An
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Mekong Delta
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Công Ty</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Về Chúng Tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Liên Hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Chính Sách
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Điều Khoản
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Theo Dõi</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 Du Lịch Việt Nam. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
