

function Banner({ banner }) {

  return (
    <section className="max-w-7xl mx-auto mt-8 py-8">
      <h2 className="text-2xl text-gray-300 text-center py-2 font-bold mb-4">
        {banner.titulo}
      </h2>
      <div
        className="w-full h-72 overflow-hidden rounded-xl shadow-2xl hover:scale-[1.02] transition duration-300"
      >
        <a
          href={banner.link}
          target="_blank"
        >
          <img
            src={banner.imagem}
            alt="Banner Forza 5"
            className="w-full h-full object-cover"
            style={{ objectPosition: "center 65%" }}
          />
        </a>
      </div>
    </section>
  );
}

export default Banner;