import { profile } from "../data/cvData";
import { scrollToSection } from "../hooks/useAnimations";

export default function Hero() {
  const handleClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href, 72);
  };

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-sky-50 via-white to-indigo-50 scroll-mt-24 pt-24"
    >
      <div className="max-w-2xl mx-auto px-6 w-full">
        <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-sky-100 py-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Salut, je suis{" "}
            <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900">{profile.title}</h2>
          <p className="text-lg md:text-xl text-gray-600 mt-4 mb-8 leading-relaxed">
            {profile.heroIntro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#projets"
              onClick={(e) => handleClick(e, "#projets")}
              className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-3 rounded-xl shadow-md hover:from-sky-600 hover:to-indigo-600 transition"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, "#contact")}
              className="w-full sm:w-auto bg-white/70 text-indigo-700 px-6 py-3 rounded-xl border border-indigo-200 hover:bg-indigo-50 transition"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
