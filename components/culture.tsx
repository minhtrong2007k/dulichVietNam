export default function Culture() {
  return (
    <section id="culture" className="py-20 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className="h-96 rounded-lg bg-cover bg-center shadow-lg"
            style={{
              backgroundImage:
                "url(/placeholder.svg?height=500&width=500&query=Vietnamese culture traditional art crafts)",
            }}
          />

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Văn Hóa Việt Nam</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Văn hóa Việt Nam là sự kết hợp độc đáo giữa truyền thống phương Đông và ảnh hưởng của các nền văn minh
              khác. Từ những lễ hội truyền thống đến các công trình kiến trúc cổ kính, mỗi góc của Việt Nam đều kể một
              câu chuyện.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold">🎨</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Nghệ Thuật Truyền Thống</h3>
                  <p className="text-muted-foreground">Tranh dân gian, gốm sứ, và các công nghệ thủ công độc đáo</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-foreground font-bold">🏮</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Lễ Hội Độc Đáo</h3>
                  <p className="text-muted-foreground">Tết Nguyên Đán, Tết Trung Thu, và nhiều lễ hội khác</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary-foreground font-bold">🍜</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Ẩm Thực Phong Phú</h3>
                  <p className="text-muted-foreground">Phở, bánh mì, cơm tấm và hàng trăm món ăn ngon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
