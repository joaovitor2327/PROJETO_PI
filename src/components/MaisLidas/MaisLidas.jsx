function MaisLidas() {
    return (
        <section className="flex items-center justify-center flex-col gap-2">
            {/* <!-- mais lidas --> */}

            <div className="bg-purple-800 rounded-lg flex items-center px-4 gap-2 mb-4">
                <h2 className="text-xl text-white font-bold">Mais lidas</h2>
            </div>

            {/* <!--  --> */}

            <ul className="grid rounded-lg bg-gray-500 grid-cols-1 p-4 justify-start">
                <li
                    className="flex items-start justify-start gap-2 border-b border-yellow py-2"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center font-bold text-sm py-1 px-2 bg-purple-500"
                    >
                        1
                    </div>
                    <h2 className="font-bold text-gray-200">
                        Remake de The Legend of Zelda: Ocarina of Time anunciado para 2026
                    </h2>
                </li>

                <li
                    className="justify-start flex items-start gap-2 border-b border-yellow py-2"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center font-bold text-sm py-1 px-2 bg-purple-500"
                    >
                        2
                    </div>
                    <h2 className="font-bold text-gray-200">
                        Minecraft como porta de entrada para a arquitetura
                    </h2>
                </li>

                <li
                    className="justify-start flex items-start gap-2 border-b border-yellow py-2"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center font-bold text-sm py-1 px-2 bg-purple-500"
                    >
                        3
                    </div>
                    <h2 className="text-sm font-bold text-gray-200">
                        30 anos de Nintendo 64: relembre 8 games nostálgicos para jogar
                        agora
                    </h2>
                </li>

                <li
                    className="justify-start flex items-start gap-2 border-b border-yellow py-2"
                >
                    <div
                        className="w-6 h-6 rounded-full flex items-center font-bold text-sm py-1 px-2 bg-purple-500"
                    >
                        4
                    </div>
                    <h2 className="font-bold text-gray-200">
                        Como derrotar a Malenia em Elden Ring?
                    </h2>
                </li>

                <li className="justify-start flex items-start gap-2 py-2">
                    <div
                        className="w-6 h-6 rounded-full flex items-center font-bold text-sm py-1 px-2 bg-purple-500"
                    >
                        5
                    </div>
                    <h2 className="font-bold text-gray-200">
                        Quanto tempo demora para zerar Dark Souls?
                    </h2>
                </li>
            </ul>
            {/* <!-- mais noticias --> */}
            <h3 className="text-3xl text-gray-300 py-8 text-center font-bold mb-4">
                Mais notícias
            </h3>
        </section>

    );
}

export default MaisLidas;