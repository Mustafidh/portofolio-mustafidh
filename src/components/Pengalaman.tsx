import {
  GraduationCap,
  CalendarDays,
  FileBadge,
  ExternalLink,
} from "lucide-react";

export default function Pengalaman() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-[#F7F8FC] px-8 py-24 md:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand/70">
              02 / My Journey
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-brand md:text-6xl">
              Pengalaman<span className="text-brand/30">.</span>
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-gray-500">
              Perjalanan saya dalam mengembangkan kemampuan, berbagi
              pengetahuan, dan mendapatkan pengalaman.
            </p>
          </div>

          <div className="hidden text-right md:block">
            <p className="font-mono text-xs tracking-widest text-gray-400">
              Riwayat Pengalaman
            </p>
            <p className="mt-2 text-sm font-medium text-brand">
              Mustafidh
            </p>
          </div>
        </div>

        {/* Experience Card */}
        <div
          className="
                    group relative overflow-hidden
                    rounded-[2rem] border border-white/80
                    bg-white/60 p-6
                    shadow-[0_15px_60px_rgba(30,41,59,0.06)]
                    backdrop-blur-xl
                    transition-all duration-500
                    hover:-translate-y-1
                    hover:shadow-[0_25px_70px_rgba(30,41,59,0.10)]
                    md:p-10
                "
        >
          {/* Card Decorative Elements */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-brand/[0.025] transition-transform duration-700 group-hover:scale-110" />

          <div className="pointer-events-none absolute right-10 top-10 h-40 w-40 rounded-full bg-brand/[0.04] blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-[180px_1fr] md:gap-14">
            {/* Left Column */}
            <div className="flex flex-row items-start justify-between md:flex-col md:justify-start">
              <div>
                <span className="font-mono text-sm tracking-wider text-brand/50">
                  01 / 01
                </span>

                <div className="mt-7 hidden h-20 w-px bg-gradient-to-b from-brand/40 to-transparent md:block" />

                {/* Logo menggantikan badge Academic Experience */}
                <div className="mt-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-brand/10 bg-brand/[0.03] p-1.5">
                  <img
                    src="/images/logoforum.png"
                    alt="Logo Forum Asisten"
                    className="h-full w-full rounded-lg object-contain"
                  />
                </div>
              </div>

              <span className="rounded-lg bg-brand/[0.05] px-3 py-2 font-mono text-xs tracking-wider text-brand/70 md:mt-8">
                NOV — JAN
              </span>
            </div>

            {/* Right Column */}
            <div className="relative">
              {/* Decorative Number */}
              <span
                className="
                                pointer-events-none absolute -right-2 -top-12
                                hidden select-none font-mono text-9xl
                                font-bold text-brand/[0.035]
                                transition-all duration-500
                                group-hover:text-brand/[0.07]
                                lg:block
                            "
              >
                01
              </span>

              <div className="relative">
                {/* Date & Institution */}
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                  <CalendarDays size={15} className="text-brand/60" />
                  <span>November 2023 – Januari 2024</span>
                  <span className="text-gray-300">/</span>
                  <span>Universitas Amikom Yogyakarta</span>
                </div>

                {/* Position */}
                <h3 className="mt-6 max-w-2xl text-2xl font-bold leading-snug tracking-tight text-brand md:text-4xl">
                  Asisten Praktikum
                  <span className="mt-1 block text-brand/55">
                    Pengantar Teknologi Informasi
                  </span>
                </h3>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500">
                  Berkesempatan menjadi asisten praktikum pada mata kuliah
                  Pengantar Teknologi Informasi dengan membantu proses
                  pembelajaran dan kegiatan praktikum mahasiswa di laboratorium
                  komputer.
                </p>

                {/* Responsibilities & Skills */}
                <div className="mt-10 grid gap-8 border-t border-brand/10 pt-8 sm:grid-cols-2">
                  {/* Responsibilities */}
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand/50">
                      Tugas dan Tanggung Jawab
                    </span>

                    <ul className="mt-5 space-y-4 text-sm leading-6 text-gray-600">
                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        Membantu mahasiswa memahami materi praktikum.
                      </li>

                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        Mendampingi kegiatan praktikum di laboratorium komputer.
                      </li>

                      <li className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        Membantu kelancaran proses pembelajaran praktikum.
                      </li>
                    </ul>
                  </div>
                 
                </div>

                {/* Footer */}
                <div
                  className="
                                    mt-10 flex flex-col gap-5
                                    border-t border-brand/10 pt-7
                                    sm:flex-row sm:items-center
                                    sm:justify-between
                                "
                >
                  {/* Certificate Button */}
                  <a
                    href="https://drive.google.com/file/d/12s57MfoBcBWqMXaiSeWzjGvmRIiL1ogL/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                                            group/btn inline-flex items-center
                                            justify-center gap-3
                                            rounded-xl border border-brand/15
                                            bg-brand px-5 py-3
                                            text-sm font-medium text-white
                                            shadow-lg shadow-brand/15
                                            transition-all duration-300
                                            hover:-translate-y-1
                                            hover:bg-brand/90
                                            hover:shadow-xl hover:shadow-brand/20
                                        "
                  >
                    <FileBadge size={18} />

                    <span>Lihat Sertifikat</span>

                    <ExternalLink
                      size={15}
                      className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Note */}
        <div
          className="
                    mt-10 flex flex-col justify-between gap-4
                    border-t border-brand/10 pt-8
                    sm:flex-row sm:items-center
                "
        ></div>
      </div>
    </section>
  );
}
