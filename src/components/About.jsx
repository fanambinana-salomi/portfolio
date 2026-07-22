import { education, experience, languages, profile } from "../data/cvData";
import { useReveal } from "../hooks/useAnimations";
import ImageWithFallback from "./ImageWithFallback";

export default function About() {
  const title = useReveal();
  const content = useReveal({ delay: 80 });
  const image = useReveal({ delay: 160 });

  return (
    <section
      id="a-propos"
      className="min-h-screen flex items-center justify-center bg-gradient-to-r from-sky-50 via-white to-indigo-50 scroll-mt-24 py-24"
    >
      <div className="max-w-5xl mx-auto px-6 w-full bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-sky-100 py-10">
        <h2
          ref={title.ref}
          style={title.style}
          className={`text-3xl font-bold text-center mb-10 ${title.className}`}
        >
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
            À propos de moi
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div ref={content.ref} style={content.style} className={content.className}>
            <div className="space-y-4 mb-8">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-gray-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Formation</h3>
                <ul className="space-y-3">
                  {education.map((item) => (
                    <li
                      key={item.degree}
                      className="rounded-xl border border-sky-100 bg-gradient-to-r from-sky-50/80 via-white to-indigo-50/80 px-4 py-3"
                    >
                      <p className="font-medium text-gray-800">{item.degree}</p>
                      <p className="text-sm text-gray-600">
                        {item.school} · {item.period}
                        {item.status ? ` · ${item.status}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Langues</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700 border border-indigo-100"
                    >
                      {lang.name} — {lang.level}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            ref={image.ref}
            style={image.style}
            className={`flex flex-col items-center md:items-end gap-6 ${image.className}`}
          >
            <ImageWithFallback
              src="/img/image1.png"
              alt="Portrait de Fidinirina Salomi"
              kind="portrait"
              className="w-64 h-64 md:w-72 md:h-80 rounded-2xl object-cover shadow-xl border-4 border-white"
            />

            <div className="w-full max-w-sm space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Expérience</h3>
              {experience.map((exp) => (
                <article
                  key={exp.company}
                  className="rounded-xl border border-sky-100 bg-white/70 px-4 py-3 shadow-sm"
                >
                  <p className="font-medium text-gray-800">{exp.role}</p>
                  <p className="text-sm text-indigo-700">{exp.company}</p>
                  <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                  <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
