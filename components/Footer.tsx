import Image from "next/image";

export default function Footer() {
    return (
        <section className="w-full justify-center flex bg-[#0a0a0a]">
            {/* Strict 1440x810 grid container */}
            <div className="relative w-full max-w-[1440px] aspect-[16/9] min-h-[100svh] md:min-h-[810px] md:max-h-[810px] flex flex-col items-center justify-center overflow-hidden px-6 md:px-12 py-8">

                {/* Visual Image Background */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <Image
                        src="/BACK.png"
                        alt="Footer Background"
                        fill
                        className="object-cover opacity-60 mix-blend-screen"
                        priority
                    />
                </div>

                {/* Top Navigation Links - Distributed */}
                <div className="absolute top-8 left-6 md:left-12 right-6 md:right-12 flex justify-between items-start text-[10px] md:text-xs tracking-[0.2em] font-medium text-gray-400 uppercase z-20">
                    <a href="https://www.instagram.com/chochiprod" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">INSTAGRAM</a>
                    <a href="https://open.spotify.com/intl-es/artist/3ZfPwW14OE7KkQRN4HQqFk?si=nXCgc0vLTre2Zif2jpNvlA" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">SPOTIFY</a>
                    <a href="https://tiktok.com/@chochiprod" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TIKTOK</a>
                    <a href="https://x.com/Chochiprod" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X / TWITTER</a>
                </div>

                {/* Refined Center Logo */}
                <div className="w-full flex items-center justify-center relative z-10 px-4 mt-8 md:mt-0">
                    <img
                        src="/logochochi.svg"
                        alt="Chochi Logo"
                        className="w-[50vw] md:w-[35vw] max-w-[500px] h-auto object-contain mix-blend-difference select-none"
                    />
                </div>

                {/* Bottom Navigation Links - Organized */}
                <div className="absolute bottom-8 left-6 md:left-12 right-6 md:right-12 text-[10px] md:text-xs tracking-[0.2em] font-medium text-gray-400 uppercase z-20 flex justify-between items-end">

                    {/* Bottom Left: Portfolio/Booking Link */}
                    <div className="flex flex-col gap-2">
                        <a href="https://clozer.io/chochi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">CLOZER</a>

                    </div>

                    {/* Bottom Center: Role (Visible from MD up) */}
                    <div className="hidden md:block text-center opacity-80">
                        Music Producer & Composer
                    </div>

                    {/* Bottom Right: Signature */}
                    <div className="text-right flex flex-col items-end gap-2">
                        <span className="hover:text-white transition-colors cursor-default">CHOCHI</span>
                        <span className="opacity-60">[ 2026 © ]</span>
                    </div>

                </div>
            </div>
        </section>
    );
}
