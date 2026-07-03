import NoticiasItem from "./NoticiasItem";

function Noticias() {

    const noticias = [
        {
            id: 1,
            imagem: "../assets/imagens/zelda oot.jpg",
            link: "https://br.ign.com/the-legend-of-zelda-ocarina-of-time/153715/mais-um-pra-conta-remake-de-the-legend-of-zelda-ocarina-of-time-chega-para-nintendo-switch-2-ainda-e",
            categoria: "Nintendo",
            textColor: "text-red-600",
            h1Color: "hover:text-red-500 font-bold text-sm transition duration-300 leading-5",
            data: "23/06/2026",
            titulo: "Remake de The Legend of Zelda: Ocarina of Time anunciado para 2026",

        },
        {
            id: 2,
            imagem: "../assets/imagens/p4 revival.jpg",
            link: "https://www.comboinfinito.com.br/principal/persona-4-revival-data-lancamento-xbox-games-showcase/",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "07/06/2026",
            titulo: "Persona 4 Revival: Data de lançamento e trailer | Xbox Games Showcase 2026",

        },
        {
            id: 3,
            imagem: "../assets/imagens/ps2.png",
            link: "https://olhardigital.com.br/2026/05/28/games-e-consoles/mais-jogos-de-ps2-vao-ganhar-remakes-nesta-geracao-veja-a-lista/",
            categoria: "Playstation",
            textColor: "text-blue-600",
            h1Color: "hover:text-blue-700 font-bold text-sm transition duration-300 leading-5",
            data: "28/05/2026",
            titulo: " Mais jogos de PS2 vão ganhar remake nesta geração | Veja a lista",

        },
        {
            id: 4,
            imagem: "../assets/imagens/luta.webp",
            link: "https://canaltech.com.br/games/melhores-jogos-de-luta-da-historia/",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "07/06/2026",
            titulo: "15 melhores jogos de luta da história | Canaltech",

        },
    ];

    return (
        <div
            className="w-full xl:w-7xl grid grid-cols sm:grid-cols-2 md:grid-cols-4 gap-8 mt-18"
        >
            {/*  noticias */}
            {noticias.map((item) => (
                <NoticiasItem key={item.id} item={item} />
            ))}

        </div>
    );
}

export default Noticias;