function ConfigNoticiasItem({ item }) {
    return (
        <>
            <div
                className="bg-gray-300 rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
                <a
                    href={item.link}
                    target="_blank"
                >
                    <img
                        src={item.imagem}
                        alt={item.titulo}
                        className="w-full h-56 object-cover"
                    />

                    <div className="p-3">
                        <div className="flex justify-between items-center text-xs mb-2">
                            <span className={`${item.textColor} font-bold uppercase`}>
                                {item.categoria}
                            </span>

                            <span className="text-gray-600"> {item.data} </span>
                        </div>

                        <h1
                            className={item.h1Color}
                        >
                            {item.titulo}
                        </h1>
                    </div>
                </a>
            </div>
        </>
    );
}

export default ConfigNoticiasItem;