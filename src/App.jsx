import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import PrincipaisNoticias from "./components/PrincipaisNoticias/PrincipaisNoticias";
import Banner from "./components/Banner/Banner";
import MaisLidas from "./components/MaisLidas/MaisLidas";
import OutrasNoticias from "./components/OutrasNoticias/OutrasNoticias";
function App() {

  const banner = {
    id: 1,
    imagem: "../assets/imagens/forza banner.jpg",
    titulo: "Forza Horizon 5 | Já disponível para Xbox Game Pass e PC",
    link: "https://forza.net/pt-BR/japanawaits?OCID=AIDcmmz7uu7339_OLA_35605999_445589123_255421250&dclid=CKbX5ZPt_JQDFXHAoAYdQTc2kw&gad_source=7&gad_campaignid=23789915222",
  }

  return (
    <>
      < Header />
      <div
        className="w-full bg-linear-to-b from-slate-900 via-purple-950 to-slate-950 min-h-screen">

        <main className="w-full py-6 mt-18">
          <PrincipaisNoticias />

          <Banner banner={banner} />

          <MaisLidas />

          <OutrasNoticias />

        </main>

      </div>
      <Footer />
    </>


  )
};

export default App;
