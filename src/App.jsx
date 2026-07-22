import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import ProjectSection from "./components/ProjectSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { newProjects, projects } from "./data/cvData";

export default function App() {
  return (
    <div className="bg-gradient-to-b from-sky-50 via-white to-indigo-50 text-gray-800">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectSection
          id="projets"
          title="Mes projets"
          intro="Réalisations abouties en stage et en contexte universitaire : facturation, ERP et applications métier conçues de bout en bout."
          items={projects}
        />
        <ProjectSection
          id="nouveaux-projets"
          title="Nouveaux projets"
          intro="Projets récents et en cours : expérience professionnelle actuelle et exploration de l'IA avec un système RAG local."
          items={newProjects}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
