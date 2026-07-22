import { useReveal } from "../hooks/useAnimations";
import ImageWithFallback from "./ImageWithFallback";

function ProjectCard({ project, index }) {
  const card = useReveal({ delay: index * 100 });

  return (
    <article
      ref={card.ref}
      style={card.style}
      className={`group bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card.className}`}
    >
      <div className="flex items-center justify-center bg-gradient-to-r from-sky-50 via-white to-indigo-50 rounded-xl border border-sky-100 h-44 mb-5 overflow-hidden">
        {project.image ? (
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            kind="project"
            className="h-24 object-contain"
          />
        ) : (
          <div className="text-center px-4">
            <div className="font-bold text-3xl bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
              {project.fallback || project.title.slice(0, 2).toUpperCase()}
            </div>
            <div className="text-sm text-gray-500 mt-1">{project.subtitle}</div>
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold mb-3 text-center">
        {project.title}
        {project.status && (
          <span className="text-indigo-600 font-semibold text-base"> ({project.status})</span>
        )}
      </h3>
      <p className="text-gray-600 leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-2 justify-center mt-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full text-sm bg-sky-50 text-sky-700 border border-sky-100"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ProjectSection({ id, title, intro, items }) {
  const heading = useReveal();
  const description = useReveal({ delay: 80 });

  return (
    <section id={id} className="py-20 bg-gradient-to-b from-white via-sky-50 to-indigo-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          ref={heading.ref}
          style={heading.style}
          className={`text-3xl font-bold text-center mb-6 ${heading.className}`}
        >
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
            {title}
          </span>
        </h2>
        <p
          ref={description.ref}
          style={description.style}
          className={`text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed ${description.className}`}
        >
          {intro}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
