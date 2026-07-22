import { profile } from "../data/cvData";
import { useReveal } from "../hooks/useAnimations";

export default function Contact() {
  const title = useReveal();
  const intro = useReveal({ delay: 80 });
  const left = useReveal({ delay: 120 });
  const right = useReveal({ delay: 180 });

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-indigo-50 via-white to-sky-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          ref={title.ref}
          style={title.style}
          className={`text-3xl font-bold text-center mb-6 ${title.className}`}
        >
          <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
            Contact
          </span>
        </h2>
        <p
          ref={intro.ref}
          style={intro.style}
          className={`text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed ${intro.className}`}
        >
          Une idée, un projet ou une opportunité de collaboration ? Écrivez-moi par e-mail ou via
          le formulaire ci-dessous.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            ref={left.ref}
            style={left.style}
            className={`bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6 ${left.className}`}
          >
            <h3 className="text-xl font-bold mb-4">Coordonnées</h3>
            <div className="space-y-3 text-gray-700">
              <a
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-xl px-4 py-3 bg-gradient-to-r from-sky-50 via-white to-indigo-50 border border-sky-100 hover:shadow-sm transition"
                href={`mailto:${profile.email}`}
              >
                <span className="font-semibold text-indigo-700">Email</span>
                <span className="text-gray-600">{profile.email}</span>
              </a>
              <a
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-xl px-4 py-3 bg-gradient-to-r from-sky-50 via-white to-indigo-50 border border-sky-100 hover:shadow-sm transition"
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                <span className="font-semibold text-indigo-700">Téléphone</span>
                <span className="text-gray-600">{profile.phone}</span>
              </a>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-xl px-4 py-3 bg-gradient-to-r from-sky-50 via-white to-indigo-50 border border-sky-100">
                <span className="font-semibold text-indigo-700">Localisation</span>
                <span className="text-gray-600">{profile.location}</span>
              </div>
              <a
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 rounded-xl px-4 py-3 bg-gradient-to-r from-sky-50 via-white to-indigo-50 border border-sky-100 hover:shadow-sm transition"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <span className="font-semibold text-indigo-700">GitHub</span>
                <span className="text-gray-600">salomi-fidinirina21</span>
              </a>
            </div>
          </div>

          <form
            ref={right.ref}
            style={right.style}
            className={`bg-white/80 backdrop-blur rounded-2xl shadow-md border border-sky-100 p-6 ${right.className}`}
            action={`https://formsubmit.co/${profile.email}`}
            method="POST"
          >
            <h3 className="text-xl font-bold mb-4">Envoyer un message</h3>
            <div className="grid grid-cols-1 gap-4">
              <input type="hidden" name="_subject" value="Nouveau message depuis le Portfolio" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={`${profile.portfolio}#contact`} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">
                  Nom
                </label>
                <input
                  id="name"
                  name="Nom"
                  type="text"
                  required
                  placeholder="Votre nom"
                  className="w-full rounded-xl border border-sky-100 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="Email"
                  type="email"
                  required
                  placeholder="votreemail@gmail.com"
                  className="w-full rounded-xl border border-sky-100 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="Message"
                  rows={5}
                  required
                  placeholder="Décrivez brièvement votre besoin…"
                  className="w-full rounded-xl border border-sky-100 bg-white/70 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-3 rounded-xl shadow-md hover:from-sky-600 hover:to-indigo-600 transition"
              >
                Envoyer
              </button>
              <p className="text-sm text-gray-500">
                Envoi activé via FormSubmit. La première fois, confirmez l'adresse e-mail de
                réception.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
