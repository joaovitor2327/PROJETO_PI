import Noticias from "../Noticias/Noticias";
function PrincipaisNoticias() {
  return (

    <section className="flex items-center flex-col">
      {/* <!-- categorias --> */}
      <div
        className="xl:w-7xl md:flex-row gap-10  mx-auto flex items-center justify-between h-10 px-4 bg-gray-600 rounded-lg"
      >
        <h1
          className="font-bold text-cyan-500 hover:text-blue-500 hover:cursor: pointer transition duration-300"
        >
          Playstation
        </h1>
        <h1
          className="font-bold text-green-600 hover:text-green-300 transition duration-300"
        >
          Xbox
        </h1>
        <h1
          className="font-bold text-red-600 hover:text-red-300 transition duration-300"
        >
          Nintendo
        </h1>
        <h1
          className="font-bold text-orange-500 hover:text-orange-300 transition duration-300"
        >
          Jogos
        </h1>
        <h1
          className="font-bold text-purple-500 hover:text-yellow-200 transition duration-300"
        >
          Retrô
        </h1>
      </div>

      <h2
        className="justify-center text-3xl text-gray-300 text-center font-bold py-10"
      >
        Principais Notícias
      </h2>

      {/* <!-- noticias principais --> */}
      <Noticias />

    </section>



  );
}

export default PrincipaisNoticias;