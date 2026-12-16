
import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  images: string[];
  github?: string;
  onImageClick?: (index: number) => void;
}

export default function ProjectCard({
  number,
  title,
  description,
  category,
  technologies,
  images,
  github,
  onImageClick,
}: ProjectCardProps) {
  const [active, setActive] = useState(0);

  const nextImage = () => {
    setActive((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActive((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <article className="group">

      {/* Screenshot Gallery */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-[0_8px_30px_-12px_rgba(38,59,99,0.22)] transition-all duration-300 group-hover:shadow-[0_16px_40px_-12px_rgba(38,59,99,0.32)]">

        <div className="aspect-[16/10]">
          {images.length > 0 && (
            <img
              src={images[active]}
              alt={`${title} screenshot ${active + 1}`}
              onClick={() => onImageClick?.(active)}
              className="h-full w-full cursor-zoom-in object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          )}
        </div>

        {/* Image Counter */}
        {images.length > 0 && (
          <div className="absolute left-4 top-4 rounded-md bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand backdrop-blur">
            {String(active + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </div>
        )}

        {/* Image Navigation */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              onClick={prevImage}
              aria-label="Previous screenshot"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand shadow-md transition hover:bg-brand hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={nextImage}
              aria-label="Next screenshot"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand shadow-md transition hover:bg-brand hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail Navigation */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              onClick={() => setActive(index)}
              aria-label={`Show screenshot ${index + 1}`}
              aria-pressed={active === index}
              className={`relative aspect-[16/10] w-16 overflow-hidden rounded-lg border-2 transition sm:w-20 ${
                active === index
                  ? 'border-brand'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt=""
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

      {/* Project Details */}
      <div className="mt-6">

        {/* Category & Number */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {category}
          </span>

          <span className="text-xs text-slate-400">
            {number}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-brand">
          {title}
        </h3>

        {/* Description & GitHub Button */}
        <div className="mt-3 flex items-start justify-between gap-4">

          <p className="min-w-0 flex-1 text-sm leading-7 text-slate-500">
            {description}
          </p>

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
              title="GitHub"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg shadow-md shadow-brand/25 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
              </svg>

              <span>GitHub</span>
            </a>
          )}

        </div>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-brand/10 hover:text-brand"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </article>
  );
}
