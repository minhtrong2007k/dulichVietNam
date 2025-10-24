const destinations = [
  {
    id: 1,
    name: "Hạ Long",
    description: "Vịnh Hạ Long với những hòn đảo đá vôi kỳ vĩ, được UNESCO công nhận là di sản thế giới.",
    image: "/ha-long-bay-vietnam-limestone-islands.jpg",
  },
  {
    id: 2,
    name: "Sapa",
    description: "Thị trấn núi xinh đẹp với ruộng bậc thang, khí hậu mát mẻ và văn hóa dân tộc độc đáo.",
    image: "/sapa-vietnam-terraced-rice-fields-mountains.jpg",
  },
  {
    id: 3,
    name: "Hội An",
    description: "Phố cổ Hội An với kiến trúc độc đáo, đèn lồng truyền thống và ẩm thực tuyệt vời.",
    image: "/hoi-an-ancient-town-vietnam-lanterns.jpg",
  },
  {
    id: 4,
    name: "Mekong Delta",
    description: "Đồng bằng sông Cửu Long với những kênh rạch, chợ nổi và cuộc sống truyền thống.",
    image: "/mekong-delta-vietnam-floating-markets.jpg",
  },
]

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Điểm Đến Nổi Tiếng</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Khám phá những địa điểm du lịch hấp dẫn nhất tại Việt Nam
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${dest.image})` }} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-2">{dest.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{dest.description}</p>
                <button className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition font-semibold">
                  Tìm Hiểu Thêm
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
