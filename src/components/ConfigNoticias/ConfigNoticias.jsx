import ConfigNoticiasItem from "./ConfigNoticiasItem";
function ConfigNoticias() {
    const confignoticias = [
        {
            id: 1,
            imagem: "../assets/imagens/jogo.png",
            link: "https://www.adrenaline.com.br/games/playstation/jogos-de-playstation-em-oferta-por-menos-de-r-40-veja-lista-16/",
            categoria: "Playstation",
            textColor: "text-blue-600",
            h1Color: "hover:text-blue-500 font-bold text-sm transition duration-300 leading-5",
            data: "18/06/2026",
            titulo: " Jogos de PlayStation em oferta por menos de R$ 40 - veja a lista!",

        },
        {
            id: 2,
            imagem: "../assets/imagens/re requiem.png",
            link: "https://www.tecmundo.com.br/voxel/503813-como-zerar-resident-evil-requiem-em-4-horas-veja-guia-de-speedrun.htm",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "23/03/2026",
            titulo: "  Como zerar Resident Evil Requiem em 4 horas? Veja guia de speedrun",

        },
        {
            id: 3,
            imagem: "../assets/imagens/ps2.png",
            link: "https://www.tecmundo.com.br/voxel/503156-a-historia-de-gta-san-andreas-relembre-a-narrativa-de-cj-antes-de-gta-6.htm",
            categoria: "Retrô",
            textColor: "text-purple-500",
            h1Color: "hover:text-purple-500 font-bold text-sm transition duration-300 leading-5",
            data: "16/02/2026",
            titulo: "   A história de GTA San Andreas! Relembre a narrativa de CJ antes de GTA 6",

        },
        {
            id: 4,
            imagem: "../assets/imagens/gta sa.png",
            link: "https://www.fsa.br/minecraft-porta-entrada-arquitetura-criatividade/",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "06/04/2026",
            titulo: "Minecraft como porta de entrada para a arquitetura",

        },
        {
            id: 5,
            imagem: "../assets/imagens/xbox-360.jpg",
            link: "https://www.omelete.com.br/games/os-50-melhores-jogos-de-xbox-360-lista-completa",
            categoria: "Xbox",
            textColor: "text-green-600",
            h1Color: "hover:text-green-600 font-bold text-sm transition duration-300 leading-5",
            data: "14/05/2026",
            titulo: " Os 50 melhores jogos de Xbox 360 de todos os tempos | omelete",

        },
        {
            id: 6,
            imagem: "../assets/imagens/mario galaxy.png",
            link: "https://nintendoboy.com.br/2025/10/review-super-mario-galaxy-super-mario-galaxy-2/",
            categoria: "Nintendo",
            textColor: "text-red-600",
            h1Color: "hover:text-red-500 font-bold text-sm transition duration-300 leading-5",
            data: "13/10/2025",
            titulo: "Review | Super Mario Galaxy + Super Mario Galaxy 2",

        },
        {
            id: 7,
            imagem: "../assets/imagens/malenia.png",
            link: "https://www.tecmundo.com.br/voxel/287844-derrotar-malenia-elden-ring.htm",
            categoria: "Jogos",
            textColor: "text-orange-500",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "11/08/2024",
            titulo: "Como derrotar Malenia em Elden Ring?",

        },
        {
            id: 8,
            imagem: "../assets/imagens/dark souls.png",
            link: "https://www.gamevicio.com/noticias/2026/05/dark-souls-trilogy-remake-em-desenvolvimento/",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "04/05/2026",
            titulo: "Dark Souls Trilogy Remake pode estar em desenvolvimento, diz YouTuber",

        },
        {
            id: 9,
            imagem: "../assets/imagens/IAemjogos.png",
            link: "https://meiobit.com/467846/ia-em-games-estudo-prejuizo-steam-fim-mito-dev-sem-talento/",
            categoria: "Jogos",
            textColor: "text-orange-500",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "24/06/2026",
            titulo: "IA em games traz mais danos que benefícios, revela estudo",

        },
        {
            id: 10,
            imagem: "../assets/imagens/Where-winds-met.png",
            link: "https://news.xbox.com/pt-br/2026/06/09/where-winds-meet-ja-esta-disponivel-e-com-beneficios-exclusivos-no-xbox-game-pass/",
            categoria: "Xbox",
            textColor: "text-green-600",
            h1Color: "hover:text-green-600 font-bold text-sm transition duration-300 leading-5",
            data: "09/06/2026",
            titulo: "Where Winds Meet já está disponível e com benefícios exclusivos no XBOX Game Pass",

        },
        {
            id: 11,
            imagem: "../assets/imagens/exclusivos-sony.png",
            link: "https://www.tecmundo.com.br/voxel/504649-sony-nao-lancara-mais-jogos-exclusivos-de-playstation-no-pc-diz-relatorio-fiscal.htm",
            categoria: "Playstation",
            textColor: "text-blue-500",
            h1Color: "hover:text-blue-500 font-bold text-sm transition duration-300 leading-5",
            data: "22/06/2026",
            titulo: " Sony não lançará mais jogos exclusivos de PlayStation no PC, diz relatório fiscal",

        },
        {
            id: 12,
            imagem: "../assets/imagens/classicos n64.png",
            link: "https://www.techtudo.com.br/noticias/2026/06/30-anos-de-nintendo-64-relembre-8-games-nostalgicos-para-jogar-agora-edjogos.ghtml",
            categoria: "Nintendo",
            textColor: "text-red-500",
            h1Color: "hover:text-red-500 font-bold text-sm transition duration-300 leading-5",
            data: "25/06/2026",
            titulo: "   30 anos de Nintendo 64: relembre 8 games nostálgicos para jogar agora",

        },
        {
            id: 13,
            imagem: "../assets/imagens/gta vi.png",
            link: "https://www.tudocelular.com/novos-produtos/noticias/n257220/gta-6-pre-venda-brasil-preco-comprar-desconto.html",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-600 font-bold text-sm transition duration-300 leading-5",
            data: "25/06/2026",
            titulo: "GTA 6 inicia pré-venda no Brasil com preço recorde; saiba onde comprar com desconto",

        },
        {
            id: 14,
            imagem: "../assets/imagens/ghost of tsushima.png",
            link: "https://br.ign.com/descontos/153435/oferta-em-dose-dupla-ghost-of-tsushima-e-ghost-of-yotei-para-ps5-ganham-descontos",
            categoria: "Playstation",
            textColor: "text-blue-600",
            h1Color: "hover:text-blue-500 font-bold text-sm transition duration-300 leading-5",
            data: "01/06/2025",
            titulo: "Oferta em dose dupla: Ghost of Tsushima e Ghost of Yōtei para PS5 ganham descontos",

        },
        {
            id: 15,
            imagem: "../assets/imagens/halo.png",
            link: "https://www.omelete.com.br/games/halo-campaign-evolved-ganha-data-de-lancamento",
            categoria: "Xbox",
            textColor: "text-green-600",
            h1Color: "hover:text-green-600 font-bold text-sm transition duration-300 leading-5",
            data: "07/06/2026",
            titulo: "Halo: Campaign Evolved ganha data de lançamento; assista ao trailer",

        },
        {
            id: 16,
            imagem: "../assets/imagens/ds1.png",
            link: "https://www.tecmundo.com.br/voxel/237245-tempo-demora-zerar-dark-souls.htm",
            categoria: "Jogos",
            textColor: "text-orange-600",
            h1Color: "hover:text-orange-500 font-bold text-sm transition duration-300 leading-5",
            data: "24/04/2022",
            titulo: "Quanto tempo demora para zerar Dark Souls?",

        },
    ];

    return (
        <div className="w-full xl:w-7xl grid grid-cols sm:grid-cols-2 md:grid-cols-4 gap-8 mt-18">
            {/*  noticias */}
            {confignoticias.map((item) => (
                <ConfigNoticiasItem key={item.id} item={item} />
            ))}

        </div>

    );
}

export default ConfigNoticias;