export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=Vietnam landscape mountains rice fields)",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Khám Phá Vẻ Đẹp Việt Nam</h1>
        <p className="text-xl md:text-2xl mb-8 text-balance">
          Hành trình tuyệt vời qua những điểm đến nổi tiếng, từ Hà Nội đến TP. Hồ Chí Minh
        </p>
        <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition">
          Bắt Đầu Hành Trình
        </button>
      </div>
    </section>
  )
}
