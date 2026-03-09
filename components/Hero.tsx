import Image from "next/image";

export default function Hero() {
    return (
        <section className="w-full bg-[#111] flex justify-center border-b border-white/10">
            <div className="relative w-full max-w-[1440px] aspect-[16/9] min-h-[100svh] md:min-h-0 flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/1front.png"
                        alt="Hero Background"
                        fill
                        className="object-cover"
                        priority
                    />

                </div>

                {/* Bottom Navigation Link */}
                <div className="absolute bottom-8 w-full flex justify-center z-20">
                    <a href="#about" className="text-[10px] md:text-xs tracking-[0.4em] font-medium text-white uppercase hover:text-white/60 transition-colors">
                        Music Producer & Composer
                    </a>
                </div>
            </div>
        </section>
    );
}
