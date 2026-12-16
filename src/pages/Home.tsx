import { useEffect, useRef, useState } from "react";
import {
  Mail,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import CodeScene from "../components/CodeScene";
import Pengalaman from "../components/Pengalaman";

export default function Home() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const skillGroups = [
    {
      title: "Bahasa Pemrograman",
      description: "Programming Languages & Web Fundamentals",
      skills: [
        { name: "PHP", category: "Programming Language" },
        { name: "JavaScript", category: "Programming Language" },
        { name: "TypeScript", category: "Programming Language" },
        { name: "Python", category: "Programming Language" },
        { name: "SQL", category: "Query Language" },
        { name: "HTML5", category: "Markup Language" },
        { name: "CSS3", category: "Style Sheet Language" },
      ],
    },
    {
      title: "Framework & Library",
      description: "Development Frameworks & Libraries",
      skills: [
        { name: "CodeIgniter 3", category: "PHP Framework" },
        { name: "Laravel", category: "PHP Framework" },
        { name: "React.js", category: "JavaScript Library" },
        { name: "Tailwind CSS", category: "CSS Framework" },
        { name: "Bootstrap", category: "CSS Framework" },
      ],
    },
    {
      title: "Database",
      description: "Database Management & Storage",
      skills: [
        { name: "MySQL", category: "Relational Database" },
        { name: "SQLite", category: "Embedded Database" },
      ],
    },
  ];

  const projects = [
    {
      number: "01",
      title: "Griyawastra",
      category: "Web E-commerce Penyewaan Busana Adat",
      description:
        "Sistem penyewaan busana adat berbasis web dengan rekomendasi menggunakan algoritma Content Based Filtering.",
      technologies: [
        "PHP",
        "CodeIgniter 3",
        "JavaScript",
        "MySQL",
        "Bootstrap",
      ],
      images: [
        "/images/p1/griyawastra.png",
        "/images/p1/griyawastra2.png",
        "/images/p1/griyawastra3.png",
        "/images/p1/griyawastra4.png",
      ],
      github: "https://github.com/mustafidh/griyawastra",
    },
    {
      number: "02",
      title: "Rifa Collection",
      category: "Web Rekomendasi Katalog Busana Adat",
      description:
        "Sistem rekomendasi katalog busana adat berbasis web dengan algoritma Apriori.",
      technologies: [
        "PHP",
        "CodeIgniter 3",
        "JavaScript",
        "MySQL",
        "Bootstrap",
      ],
      images: [
        "/images/p2/rifa.png",
        "/images/p2/rifa2.png",
        "/images/p2/rifa3.png",
        "/images/p2/rifa4.png",
      ],
      github: "https://github.com/Mustafidh/rifacollection",
    },
    {
      number: "03",
      title:
        "Analisis Sentimen Ulasan Aplikasi Gemini Menggunakan Algoritma SVM",
      category: "Web Machine Learning",
      description:
        "Sistem analisis sentimen berbasis web untuk ulasan aplikasi Gemini menggunakan algoritma Support Vector Machine (SVM).",
      technologies: ["Python", "Streamlit"],
      images: [
        "/images/p3/svm1.png",
        "/images/p3/svm.png",
        "/images/p3/svm2.png",
      ],
      github: "https://github.com/Mustafidh/svm_gemini",
    },
    {
      number: "04",
      title: "Petualangan Nama",
      category: "Web Interaktif Edukasi Anak",
      description:
        "Sistem edukasi berbasis web interaktif untuk anak-anak dengan belajar gambar sesuai huruf nama.",
      technologies: ["HTML", "CSS", "JavaScript"],
      images: [
        "/images/p4/pnama.png",
        "/images/p4/pnama2.png",
        "/images/p4/pnama3.png",
      ],
      github: "https://github.com/Mustafidh/project-petualangan-nama",
    },
  ];
  const gmailUrl = new URL("https://google.com");
  gmailUrl.searchParams.set("view", "cm");
  gmailUrl.searchParams.set("fs", "1");
  gmailUrl.searchParams.set("to", "adinugraha3104@gmail.com");

  const [lightbox, setLightbox] = useState<{
    images: string[];
    index: number;
  } | null>(null);

  const closeLightbox = () => setLightbox(null);

  const nextLightboxImage = () => {
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null,
    );
  };

  const prevLightboxImage = () => {
    setLightbox((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : null,
    );
  };
  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextLightboxImage();
      if (e.key === "ArrowLeft") prevLightboxImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();

      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX - 200}px, ${glowY - 200}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    section.addEventListener("mousemove", handleMouseMove);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>

      <div className="min-h-screen bg-white text-gray-900">
        <Navbar />

        {/* HERO SECTION */}
        <section
          ref={sectionRef}
          id="home"
          className="group relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden px-6 py-16 md:px-12 lg:px-20"
        >
          {/* Spotlight */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute left-0 top-0 z-0 h-[400px] w-[400px] rounded-full bg-brand/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Main Layout: gap-16 di HP agar jarak bawah tombol ke CodeScene lega */}
          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 md:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4">
            {/* LEFT: PROFILE */}
            <div className="relative z-20 max-w-xl">
              <p className="text-lg font-semibold text-brand md:text-xl">
                Selamat datang di &lt;Portofolio /&gt;
              </p>

              <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight md:text-6xl xl:text-7xl">
                Saya
                <span className="block text-brand">Mustafidh Adi</span>
              </h1>

              <h5 className="mt-5 text-xl leading-relaxed text-gray-500 md:text-2xl">
                Junior Full Stack Developer
                <span className="block">Web &amp; Backend Enthusiast</span>
              </h5>

              {/* Tambah mb-2 di HP untuk memastikan ruang ekstra di bawah tombol */}
              <div className="mt-8 mb-2 flex flex-wrap gap-4 lg:mb-0">
                <a
                  href="#projects"
                  className="rounded-lg bg-brand px-7 py-3 font-bold text-white shadow-brand/25 transition duration-300 hover:bg-white hover:text-brand hover:shadow-lg hover:shadow-brand/40"
                >
                  Lihat Proyek <span>→</span>
                </a>

                <a
                  href="#contact"
                  className="rounded-lg px-7 py-3 font-bold text-brand shadow-md shadow-brand/25 transition duration-300 hover:bg-brand hover:text-white hover:shadow-lg hover:shadow-brand/40"
                >
                  Hubungi Saya
                </a>
              </div>
            </div>

            {/* RIGHT: RESPONSIVE CODE EDITOR */}
            <div className="relative z-10 mx-auto mt-6 flex h-auto w-full max-w-[560px] items-center justify-center lg:mt-0 lg:h-[440px]">
              <CodeScene />
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="relative overflow-hidden bg-gray-50 px-8 py-24 md:px-20"
        >
          {/* Background Decoration */}
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand/30 blur-[100px]" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand/30 blur-[100px]" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
            {/* Left - Profile Image */}

            <div className="relative isolate mx-auto flex w-full max-w-md items-center justify-center py-10">
              {/* Background Glow */}
              <div className="absolute h-80 w-80 rounded-full bg-brand/25 blur-[90px]" />

              {/* Main Glassmorphism Box */}
              <div className="absolute inset-x-8 top-10 bottom-10 rotate-[-8deg] rounded-[3rem] bg-gradient-to-br from-white/60 via-white/35 to-sky-100/40 shadow-2xl shadow-brand/25 backdrop-blur-2xl" />

              {/* Decorative Glass Box */}
              <div className="absolute -right-2 top-5 h-32 w-32 rotate-12 rounded-3xl bg-gradient-to-br from-white/70 to-sky-200/30 shadow-xl shadow-sky-200/20 backdrop-blur-xl" />

              {/* Decorative Circle */}
              <div className="absolute -bottom-2 left-2 h-24 w-24 rounded-full bg-gradient-to-br from-sky-200/40 to-white/30 shadow-lg backdrop-blur-xl" />

              {/* Profile Image */}
              <div className="relative z-10 h-[430px] w-full">
                <img
                  src="./images/adi.png"
                  alt="Profile"
                  className="h-full w-full origin-bottom scale-125 object-contain object-bottom drop-shadow-2xl"
                />

                {/* Glassmorphism Cover - Menutupi Bagian Kaki */}
                <div className="absolute inset-x-5 bottom-0 z-10 h-[105px] overflow-hidden rounded-[2rem]  bg-gradient-to-br from-white/75 via-sky-50/70 to-brand/25 shadow-[0_-8px_30px_rgba(255,255,255,0.25)] backdrop-blur-2xl">
                  {/* Decorative Glass Detail */}
                  <div className="absolute left-6 top-5 h-10 w-10 rounded-full  bg-white/35 shadow-inner backdrop-blur-xl" />

                  <div className="absolute bottom-5 right-7 h-8 w-20 rounded-full  bg-white/40 shadow-sm backdrop-blur-xl" />

                  {/* Soft Glow */}
                  <div className="absolute -bottom-12 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-brand/20 blur-2xl" />
                </div>

                {/* Bottom Blend */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-5 rounded-b-[2rem] bg-white/20 blur-md" />
              </div>

              {/* Floating Glass Badge - Right */}
              <div className="absolute -right-4 top-24 z-20 h-9 w-14 rounded-full bg-white/50 shadow-xl shadow-brand/10 backdrop-blur-xl" />

              {/* Floating Glass Badge - Bottom Left */}
              <div className="absolute -bottom-2 left-0 z-20 h-9 w-16 rounded-2xl bg-gradient-to-br from-white/70 to-sky-100/40 shadow-xl shadow-brand/10 backdrop-blur-xl" />
            </div>

            {/* Right - About Content */}
            <div className="relative">
              <span className="inline-block rounded-full shadow-md shadow-brand/25 px-4 py-2 text-sm font-semibold tracking-wide text-brand">
                Tentang Saya
              </span>

              <h2 className="mt-6 text-xl font-extrabold leading-tight text-gray-900 md:text-5xl">
                Membangun
                <span className="block text-brand bg-clip-text">
                  Pengalaman Digital
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Halo! Saya Mustafidh Al Ghanny Adi Nugraha lulusan S1 Sistem
                Informasi Universitas Amikom Yogyakarta yang memiliki minat
                dalam pengembangan aplikasi web, khususnya Full-Stack Web
                Development. Saya tertarik membangun aplikasi web yang responsif
                dan fungsional, mulai dari perancangan antarmuka hingga
                pengelolaan database dan pengembangan sisi server.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Saya memiliki pengalaman mengembangkan berbagai proyek
                menggunakan PHP, JavaScript, Laravel, CodeIgniter, dan React.
                Saya senang mempelajari teknologi baru, mengasah kemampuan
                pemecahan masalah, serta menerapkan penulisan kode yang rapi dan
                terstruktur untuk menghasilkan solusi digital yang bermanfaat.
              </p>

              {/* Button */}
              <div className="mt-9">
                <a
                  href="#projects"
                  className="rounded-lg px-7 py-4 font-bold text-brand shadow-md shadow-brand/25 transition duration-300 hover:bg-brand hover:text-white hover:shadow-lg hover:shadow-brand/40"
                >
                  Explore Proyek
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-gray-50 px-8 py-20 md:px-20">
          {/* Section Heading */}
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gray-400">
              Ekosistem Kerja
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand md:text-4xl">
              Kompetensi Teknis<span className="text-brand">.</span>
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-500">
              Teknologi, bahasa pemrograman, dan tools yang saya gunakan dalam
              membangun serta mengembangkan aplikasi web.
            </p>
          </div>

          {/* Skill Groups */}
          <div className="space-y-12">
            {skillGroups.map((group) => (
              <div key={group.title}>
                {/* Group Heading */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {group.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {group.description}
                  </p>
                </div>

                {/* Skill Cards */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {group.skills.map((skill, index) => (
                    <SkillCard
                      key={skill.name}
                      name={skill.name}
                      category={skill.category}
                      index={index + 1}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pengalaman */}
        <div id="pengalaman">
          <Pengalaman />
        </div>

        {/* Projects */}
        <section
          id="projects"
          className="bg-white px-6 py-24 md:px-16 lg:px-24"
        >
          <div className="mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-semibold tracking-[0.2em] text-slate-500">
                  PORTFOLIO
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand md:text-5xl">
                  Proyek Unggulan<span className="text-brand">.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500">
                  Beberapa proyek yang pernah saya kerjakan sebagai bagian dari
                  proses belajar dan pengembangan kemampuan.
                </p>
              </div>
              <span className="text-sm text-slate-400">04 Proyek</span>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.number}
                  {...project}
                  onImageClick={(index) =>
                    setLightbox({ images: project.images, index })
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}

        <section
          id="contact"
          className="relative isolate overflow-hidden bg-brand px-6 py-24 md:px-16 lg:px-24"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-300/20 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">
            {/* Glass Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/[0.08] px-7 py-14 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] backdrop-blur-xl md:px-14 md:py-20">
              {/* Decorative Circle */}
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative z-10 mx-auto max-w-3xl text-center">
                {/* Label */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium tracking-wide text-white/80">
                    Terbuka untuk kesempatan baru
                  </span>
                </div>

                {/* Heading */}
                <h2 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                  Mari Berkolaborasi dan
                  <span className="block text-white/60">
                    Mewujudkan Ide Bersama.
                  </span>
                </h2>

                {/* Description */}
                <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65 md:text-base">
                  Punya ide menarik, peluang kerja, atau ingin berdiskusi
                  seputar teknologi? Saya terbuka untuk terhubung, berbagi
                  pengalaman, dan menciptakan sesuatu yang bermanfaat bersama.
                </p>

                {/* Contact Button */}

                {/* Contact Buttons */}
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/628886538542"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100 hover:shadow-xl"
                  >
                    <MessageCircle size={19} />
                    WhatsApp
                  </a>

                  {/* Email */}
                  <a
                    href={gmailUrl.toString()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                  >
                    <Mail size={19} />
                    Email
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/thenmust.adi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-3.5 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:text-pink-300"
                  >
                    <FaInstagram size={20} />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/mustafidhadi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-3.5 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:text-blue-300"
                  >
                    <FaLinkedinIn size={20} />
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/Mustafidh"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-3.5 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 hover:text-gray-300"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
            
                <p className="text-xs mt-8 space-y-2 text-center text-white/40">
                  Email: adinugraha3104@gmail.com
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
              <p>
                © {new Date().getFullYear()} Mustafidh Adi. All Rights Reserved.
                Seluruh hak cipta dilindungi.
              </p>

              <p>Dibuat dengan semangat dan kreativitas.</p>
            </div>
          </div>
        </section>
      </div>

      {lightbox && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          {/* Tombol Close */}
          <button
            onClick={closeLightbox}
            aria-label="Tutup preview"
            className="absolute right-6 top-6 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25"
          >
            <X size={24} />
          </button>

          {/* Tombol Geser Kiri */}
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevLightboxImage();
              }}
              aria-label="Gambar sebelumnya"
              className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:left-8"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Kontainer Gambar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center"
          >
            <img
              src={lightbox.images[lightbox.index]}
              alt={`Preview ${lightbox.index + 1}`}
              className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            />
            <span className="mt-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white/90">
              {lightbox.index + 1} / {lightbox.images.length}
            </span>
          </div>

          {/* Tombol Geser Kanan */}
          {lightbox.images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextLightboxImage();
              }}
              aria-label="Gambar selanjutnya"
              className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 md:right-8"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
