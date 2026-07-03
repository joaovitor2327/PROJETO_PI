import "./Footer.css";

function Footer() {
    return (
     <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div
        className="w-full xl:w-7xl xl:px-20 mx-auto flex flex-col md:flex-row gap-10"
      >
        <div className="justify-items-center xl:justify-items-start px-2">
          <h2 className="text-2xl font-bold text-white mb-4">Pro Lobby</h2>
          <p className="text-gray-500 lg:w-100 mb-6">
            Soluções digitais modernas para impulsionar o seu negócio com
            tecnologia e design.
          </p>

        </div>
        <div className="px-15 justify-items-center xl:justify-items-start">
          <h3 className="text-white font-semibold mb-4">Navegação</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">E-Sports</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">Notícias</a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">Comunidade</a>
            </li>
          </ul>
        </div>
        <div className="justify-items-center xl:justify-items-start">
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-blue-400 transition"
                >Fichas de RPG</a
              >
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition"
                >Guia de Jogos</a
              >
            </li>
          </ul>
        </div>

        <div className="px-15 justify-items-center xl:justify-items-start">
          <h3 className="text-white font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-500 mb-4">
            Receba novidades diretamente no seu email.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Seu email"
              className="p-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none"
            />
            <button
              className="bg-purple-600 px-4 rounded-r-lg hover:bg-purple-700 text-white"
            >
              OK
            </button>
          </form>
        </div>
      </div>

      <div
        className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-600"
      >
        <p>&copy; 2026 Prolobby. Todos os direitos reservados.</p>
      </div>
    </footer>
    
    );
    }

    export default Footer;