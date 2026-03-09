export default function Releases() {
    const releases = [
        { title: "Romance", artist: "Danny Ocean", year: "2022" },
        { title: "BEBE", artist: "Danny Ocean", year: "2022" },
        { title: "Disfruta tu viernes", artist: "Danny Ocean, Big Soto", year: "2022" },
        { title: "Pa' que me llamas?", artist: "Danny Ocean", year: "2022" },
        { title: "POLVORA", artist: "Mora Ft. Yandel", year: "2023" },
        { title: "No te enamores de él", artist: "Danny Ocean", year: "2024" },
        { title: "a mi también me duele", artist: "Lagos", year: "2024" },
        { title: "La Renta", artist: "Chune, Eithan", year: "2024" },
        { title: "BB No Cree En El Amor", artist: "Chune, Chochi", year: "2024" },
        { title: "Me Dice Que Quiere", artist: "Chune, Erre Mood", year: "2023" },
        { title: "Emperre", artist: "Chune, Andy Paradise", year: "2023" },
        { title: "Fresita Malandra", artist: "Chune, Fendayer", year: "2023" },
        { title: "Mi Polvi", artist: "Chune, Yan Leyton", year: "2023" },
        { title: "Tego Calde", artist: "Chune, EmmanuelYTS", year: "2023" },
        { title: "Salgo Pa La Calle", artist: "Erre Mood, Chochi", year: "2023" },
        { title: "Canciones tristes para dias tristes", artist: "Sxnthi", year: "2023" },
        { title: "BB Dime Que Se Siente", artist: "Chune, Chochi", year: "2023" },
        { title: "Visaje", artist: "Sxnthi, Chochi", year: "2022" },
        { title: "Explícito", artist: "Chune, Fendayerxxx", year: "2022" },
        { title: "No soy la luz, me dicen el sol", artist: "Sxnthi", year: "2022" },
        { title: "Al Son del Cora", artist: "Lefó", year: "2021" },
        { title: "Pijamitax", artist: "Baskiat", year: "2021" },
        { title: "Verte Pa", artist: "Chune", year: "2021" }
    ];

    // Split into chunks of 12 for the 1440x810 grid constraints
    const chunkedReleases = [];
    for (let i = 0; i < releases.length; i += 12) {
        chunkedReleases.push(releases.slice(i, i + 12));
    }

    return (
        <section className="w-full bg-[#111] flex flex-col items-center">
            {chunkedReleases.map((pageGroup, pageIndex) => (
                <div key={pageIndex} className="w-full border-t border-white/10 flex justify-center border-b releases-page">
                    {/* Strict 1440x810 grid container */}
                    <div className="relative w-full max-w-[1440px] aspect-[16/9] min-h-[100svh] md:min-h-[810px] md:max-h-[810px] flex flex-col px-6 md:px-16 pt-12 md:pt-14 pb-8 overflow-hidden">

                        {/* Awwwards Style Header (Only on first page, or repeated faintly) */}
                        <div className="flex justify-between items-end mb-8 md:mb-12 border-b border-white/20 pb-4">
                            <h2 className="text-4xl md:text-[5.5rem] leading-[0.8] tracking-tighter uppercase font-bold">
                                {pageIndex === 0 ? (
                                    <>
                                        <span className="text-gray-500 block">RELEASES</span>
                                        <span className="text-white block ml-8 md:ml-16">& COLLABS</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="text-gray-600 block">ARCHIVE</span>
                                        <span className="text-white block ml-8 md:ml-16">VOL. 0{pageIndex + 1}</span>
                                    </>
                                )}
                            </h2>
                            <span className="text-sm md:text-lg tracking-[0.3em] font-light text-gray-500 uppercase pb-1">
                                {pageIndex + 1} / {chunkedReleases.length}
                            </span>
                        </div>

                        {/* Two Column Grid for the tracklist to fit within 810px height nicely */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-0 h-full">
                            {pageGroup.map((release, i) => (
                                <div key={i} className="flex flex-col justify-center border-b border-white/10 py-2 md:py-3 group hover:bg-white/[0.02] transition-colors relative">
                                    <div className="flex justify-between items-start">
                                        <div className="flex flex-col pr-4">
                                            <h3 className="text-base md:text-xl font-bold tracking-tight text-white group-hover:pl-2 transition-all duration-300">
                                                {release.title}
                                            </h3>
                                            <p className="text-xs md:text-sm text-gray-400 font-light mt-1 group-hover:pl-2 transition-all duration-300 delay-75">
                                                {release.artist}
                                            </p>
                                        </div>

                                        <div className="flex flex-col items-end gap-1 shrink-0">
                                            {/* Indicators removed */}
                                        </div>
                                    </div>

                                    {/* Hover Reveal Line */}
                                    <div className="absolute bottom-0 left-0 h-[1px] bg-white w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}
