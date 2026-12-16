
export default function Navbar() {
    return (
        <nav className="flex items-center justify-between bg-transparent px-8 py-6 md:px-20">

            <a href="/" className="text-xl font-bold text-brand">
                Mustafidh
            </a>

            <div className="hidden items-center gap-8 text-bold md:flex">
                <a href="#home" className="hover:text-brand">
                    Beranda
                </a>

                <a href="#about" className="hover:text-brand">
                    Tentang Saya
                </a>

                <a href="#skills" className="hover:text-brand">
                    Skill
                </a>

                <a href="#pengalaman" className="hover:text-brand">
                    Pengalaman
                </a>

                <a href="#projects" className="hover:text-brand">
                    Proyek
                </a>

                <a href="#contact" className="hover:text-brand">
                    Kontak
                </a>
            </div>

        </nav>
    );
}
