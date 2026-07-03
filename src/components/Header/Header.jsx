import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="w-full bg-gray-950 fixed top-0 shadow-lg z-50">
      <div className="py-4 xl:w-7xl mx-auto flex items-center justify-between">

        {/* logo */}
        <div>
          <h1 className="text-2xl text-purple-400 font-bold">Pro Lobby</h1>
        </div>

        <div>
          <h1 className="text-2xl text-white font-bold">Portal de Notícias</h1>
        </div>
        {/* MenuHeader */}
        <div className="flex gap-4">

          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            className="w-14 h-14 rounded-full"
            alt="Foto de perfil"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
