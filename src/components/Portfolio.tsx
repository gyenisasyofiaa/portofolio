"use client";
 
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Monitor, Smartphone, X } from "lucide-react";
 
type Project = {
  title: string;
  description: string;
  technologies: string;
  image: string;
  liveDemo: string;
  github: string;
};
 
const projects: Project[] = [
  {
    title: "Ruang Tambah",
    description: "Website Profile Ruang Tambah",
    technologies: "Next.js · React · TypeScript · Tailwind CSS",
    image: "/images/portofolio-5.png",
    liveDemo: "https://ruang-tambah.vercel.app",
    github: "https://github.com/ruangtambah/ruang-tambah-company",
  },
  {
    title: "HydroGrow",
    description: "Aplikasi Pencatatan Petani Hidroponik berbasis web untuk membantu UMKM Nanda Hidroponik.",
    technologies: "Next.js · React · TypeScript · Tailwind CSS",
    image: "/images/portofolio-6.png",
    liveDemo: "https://nandahidroponik.vercel.app",
    github: "#", // TODO: isi link GitHub
  },
  {
    title: "MiniPOS",
    description: "Aplikasi kasir sederhana untuk mengelola produk dan transaksi.",
    technologies: "Next.js · React · TypeScript · Tailwind CSS",
    image: "/images/portofolio-3.png",
    liveDemo: "https://minipos-gyenisa.vercel.app",
    github: "https://github.com/gyenisasyofiaa/minipos",
  },
  {
    title: "Calculator",
    description: "Aplikasi kalkulator berbasis web untuk mempraktikkan logika pemrograman.",
    technologies: "Next.js · React · TypeScript · Tailwind CSS",
    image: "/images/portofolio-4.png",
    liveDemo: "#", // TODO: isi link live demo
    github: "#", // TODO: isi link GitHub
  },
  {
    title: "Tracker.io",
    description: "Website pencatatan keuangan berbasis JavaScript yang mengimplementasikan DOM Manipulation, CRUD transaksi, dan localStorage.",
    technologies: "HTML · CSS · JavaScript",
    image: "/images/portofolio-1.png",
    liveDemo: "https://expense-tracker-starter-project.vercel.app/",
    github: "https://github.com/gyenisasyofiaa/expense-tracker-starter-project",
  },
  {
    title: "Notes",
    description: "Mengembangkan aplikasi catatan berbasis React yang mendukung penambahan, penghapusan, pencarian, dan pengelolaan catatan berbasis state.",
    technologies: "React · JavaScript · HTML · CSS",
    image: "/images/portofolio-2.png",
    liveDemo: "https://my-personal-notes-gyenisa.vercel.app",
    github: "https://github.com/gyenisasyofiaa/my-personal-notes",
  },
];
 
// Link yang belum ada ("#" atau kosong) tidak ditampilkan sebagai tombol.
const hasLink = (url: string) => url !== "" && url !== "#";
 
function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (project: Project) => void;
}) {
  const canPreview = hasLink(project.liveDemo);
 
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="group relative flex h-56 items-center justify-center bg-gray-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
 
        {/* Klik gambar untuk membuka preview */}
        {canPreview && (
          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`Preview ${project.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40 focus-visible:bg-black/40"
          >
            <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 opacity-0 shadow transition group-hover:opacity-100 group-focus-visible:opacity-100">
              Preview Website
            </span>
          </button>
        )}
      </div>
 
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
        <p className="mt-3 leading-7 text-gray-600">{project.description}</p>
        <p className="mt-4 text-sm font-medium text-gray-500">{project.technologies}</p>
 
        <div className="mt-6 flex flex-wrap gap-3">
          {canPreview && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
          >
            Live Demo
          </a>
          )}
 
          {canPreview && (
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Preview
          </button>
          )}
 
          {hasLink(project.github) && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            GitHub
          </a>
          )}
        </div>
      </div>
    </div>
  );
}
 
// Popup yang menampilkan website project secara langsung (iframe)
function PreviewDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      setLoading(true);
      dialog.showModal();
    }
    if (!project && dialog.open) dialog.close();
  }, [project]);
 
  return (
    <dialog
      ref={dialogRef}
      aria-label={project ? `Preview ${project.title}` : "Preview"}
      onClose={onClose}
      onClick={(event) => {
        // Klik di luar kotak menutup popup
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto h-[90vh] w-[calc(100%-2rem)] max-w-6xl overflow-hidden rounded-2xl bg-white p-0 shadow-xl backdrop:bg-black/50"
    >
      {project && (
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
            <h3 className="truncate font-semibold text-gray-900">{project.title}</h3>
 
            <div className="flex items-center gap-2">
              <div className="hidden rounded-lg border border-gray-200 p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setDevice("desktop")}
                  aria-label="Tampilan desktop"
                  aria-pressed={device === "desktop"}
                  className={`rounded-md p-1.5 transition ${device === "desktop" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                >
                  <Monitor size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setDevice("mobile")}
                  aria-label="Tampilan mobile"
                  aria-pressed={device === "mobile"}
                  className={`rounded-md p-1.5 transition ${device === "mobile" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                >
                  <Smartphone size={16} />
                </button>
              </div>
 
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                <ExternalLink size={14} />
                <span className="hidden sm:inline">Buka di tab baru</span>
              </a>
 
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup preview"
                className="rounded-lg p-1.5 text-gray-600 transition hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
          </div>
 
          {/* Website */}
          <div className="relative flex flex-1 justify-center bg-gray-100">
            {loading && (
              <p className="absolute inset-0 flex items-center justify-center text-sm text-gray-500">
                Memuat website...
              </p>
            )}
            <iframe
              key={project.liveDemo}
              src={project.liveDemo}
              title={`Preview ${project.title}`}
              loading="lazy"
              onLoad={() => setLoading(false)}
              className={`relative h-full border-0 bg-white transition-all duration-300 ${
                device === "mobile" ? "w-[390px] max-w-full shadow-lg" : "w-full"
              }`}
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
 
export default function Portfolio() {
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
 
  return (
    <section id="portfolio" className="border-t bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Project Saya
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Beberapa project yang saya kerjakan selama mempelajari pemrograman dan pengembangan aplikasi.
          </p>
        </div>
 
        {/* Project Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onPreview={setPreviewProject}
            />
          ))}
        </div>
      </div>
 
      <PreviewDialog
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}