import Image from "next/image";

export default function About() {
    return (
        <section className="w-full bg-[#0a0a0a] border-b border-white/10 flex justify-center">
            {/* Strict 1440x810 grid container */}
            <div className="relative w-full max-w-[1440px] aspect-[16/9] min-h-[100svh] md:min-h-[810px] md:max-h-[810px] flex items-center justify-center overflow-hidden px-8 md:px-16">

                {/* Massive Background Logo Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center opacity-[0.03] pointer-events-none select-none z-0">
                    <img
                        src="/logochochi.svg"
                        alt="Chochi Logo Watermark"
                        className="w-[80vw] h-auto object-contain"
                    />
                </div>

                <div className="w-full relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">

                        {/* Left: Image & Title */}
                        <div className="lg:col-span-5 flex flex-col relative w-full h-full justify-center">
                            <h2 className="text-xs md:text-sm tracking-[0.5em] text-gray-500 uppercase font-light mb-6">
                                01. THE STORY
                            </h2>

                            <div className="relative w-full max-w-sm mx-auto lg:max-w-none aspect-[4/5] lg:aspect-[3/4] filter grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden shadow-2xl">
                                <Image
                                    src="/2553DC92-9255-4ED6-8CDC-087B716D33F8.png"
                                    alt="Raúl Ponce (Chochi)"
                                    fill
                                    className="object-cover object-top hover:scale-105 transition-transform duration-700"
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                />
                            </div>
                        </div>

                        {/* Right: Typography */}
                        <div className="lg:col-span-7 flex flex-col lg:pl-4">
                            <h3 className="text-[3.5rem] md:text-5xl lg:text-[7.5rem] leading-[0.8] tracking-tighter uppercase font-bold mb-6 relative">
                                <span className="block text-gray-600">ABOUT</span>
                                <span className="block ml-10 lg:ml-24 text-white">CHOCHI</span>
                            </h3>

                            <div className="ml-0 lg:ml-6 border-l border-white/10 pl-5 lg:pl-8 flex flex-col gap-4">
                                {/* Intro Paragraph - Large & Distinct */}
                                <p className="text-white text-xl md:text-2xl font-light leading-snug tracking-tight">
                                    Productor y compositor venezolano con más de <span className="font-medium italic">15 años</span> de trayectoria en la industria musical.
                                </p>

                                {/* Body Paragraphs - High Contrast & Editorial Spacing */}
                                <div className="text-sm font-light leading-[1.6] text-gray-400 space-y-3 max-w-2xl">
                                    <p>
                                        <span className="text-white font-medium">Nacido en Cumaná, estado Sucre (1993)</span>, inició su carrera en la adolescencia inmerso en la movida del rap. Forjando desde entonces una huella imborrable, evolucionó hasta consolidarse como <span className="text-white font-medium">CHOCHI</span> (anteriormente DaGoldBeat). Hoy, es una de las figuras más notables en su campo, demostrando siempre una gran versatilidad.
                                    </p>

                                    <p>
                                        Su carrera alcanzó nuevos hitos entre 2022 y 2024 gracias a colaboraciones de alto perfil con referentes globales de la música urbana como <span className="text-white">Danny Ocean, Yandel, Mora y Big Soto</span>.
                                    </p>

                                    <p className="pl-4 border-l-2 border-sky-400 italic text-gray-300">
                                        Trabajando junto a Danny Ocean, aportó una atmósfera única a cada producción, brillando por su impecable calidad. Fue pieza clave en "BEBE", "Romance", "Disfruta tu viernes" y "Pa&apos; que me llamas?", del aclamado álbum <span className="text-white underline decoration-white/30 underline-offset-2">@Dannocean</span> (2022).
                                    </p>
                                </div>

                                {/* Timeline / Milestones */}
                                <div className="pt-3 mt-1 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <span className="block text-lg font-medium text-white mb-1">2023</span>
                                        <p className="text-gray-400 text-sm leading-[1.4]">
                                            Marcó el cumplimiento de una de sus mayores metas: colaborar con Yandel, su gran referente desde la infancia. Produjo junto a Mora un tema para el exitoso álbum <span className="text-white">"Estrella"</span>.
                                        </p>
                                    </div>
                                    <div>
                                        <span className="block text-lg font-medium text-white mb-1">2024</span>
                                        <p className="text-gray-400 text-sm leading-[1.4]">
                                            Continuó su racha sumando su talento a Danny Ocean para el álbum <span className="text-white">"Reflexa"</span> ("No te enamores de él"). Dejó su firma en el esperado álbum <span className="text-white">"Venequia"</span> (Lagos) en el tema "a mi también me duele".
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
