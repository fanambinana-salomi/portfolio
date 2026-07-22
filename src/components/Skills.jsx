import { skillCategories, skillIcons, softSkills } from "../data/cvData";
import { useReveal } from "../hooks/useAnimations";
import ImageWithFallback from "./ImageWithFallback";

function CategoryBlock({ category, index }) {
  const block = useReveal({ delay: index * 70 });

  return (
    <div
      ref={block.ref}
      style={block.style}
      className={`bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6 ${block.className}`}
    >
      <h3 className="text-lg font-bold text-gray-900 mb-4">{category.title}</h3>
      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 rounded-full text-sm bg-sky-50 text-sky-700 border border-sky-100"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ skill, index }) {
  const card = useReveal({ delay: index * 60 });

  return (
    <div
      ref={card.ref}
      style={card.style}
      className={`bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card.className}`}
    >
      <div className="flex items-center justify-center h-20">
        <ImageWithFallback
          src={skill.src}
          alt={skill.name}
          kind="icon"
          className="w-16 h-16 object-contain"
        />
      </div>
      <h3 className="text-xl font-bold text-center">{skill.name}</h3>
    </div>
  );
}

export default function Skills() {
  const title = useReveal();
  const intro = useReveal({ delay: 80 });

  return (
    <section id="competences" className="py-20 bg-gradient-to-b from-indigo-50 via-white to-sky-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          ref={title.ref}
          style={title.style}
          className={`text-3xl font-bold text-center mb-6 ${title.className}`}
        >
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
            Mes compétences
          </span>
        </h2>
        <p
          ref={intro.ref}
          style={intro.style}
          className={`text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed ${intro.className}`}
        >
          Langages, frameworks, bases de données et outils que j'utilise au quotidien pour
          concevoir des applications complètes, fiables et évolutives.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mb-14">
          {skillIcons.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {skillCategories.map((category, index) => (
            <CategoryBlock key={category.title} category={category} index={index} />
          ))}
        </div>

        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Qualités & soft skills</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700 border border-indigo-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
