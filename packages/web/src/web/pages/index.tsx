import { useState } from "react";
import { Leaf, Phone, Mail, MapPin, ChevronDown, Star, CheckCircle, Sprout, Droplets, Sun, Users } from "lucide-react";

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ nom: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ nom: "", email: "", message: "" });
  };

  return (
    <div className="font-poppins text-[#1A1A1A] bg-[#F9F6F0]">

      {/* ─── NAVBAR ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2D6A2F]/95 backdrop-blur-sm shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="SngFarm" className="h-10 w-10 rounded-full object-cover border-2 border-[#F5C518]" />
            <span className="text-white font-bold text-xl tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>SngFarm</span>
          </div>
          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-8 text-white text-sm font-medium">
            {["accueil","à-propos","produits","galerie","témoignages","contact"].map(s => (
              <li key={s}>
                <a href={`#${s}`} className="hover:text-[#F5C518] transition-colors capitalize">{s.replace("-", " ")}</a>
              </li>
            ))}
          </ul>
          {/* Mobile burger */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-2xl">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#2D6A2F] px-6 pb-4 flex flex-col gap-3 text-white text-sm font-medium">
            {["accueil","à-propos","produits","galerie","témoignages","contact"].map(s => (
              <a key={s} href={`#${s}`} className="capitalize hover:text-[#F5C518]" onClick={() => setMenuOpen(false)}>
                {s.replace("-", " ")}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-corn.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/70 via-[#2D6A2F]/50 to-[#1A1A1A]/80" />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#F5C518]/20 border border-[#F5C518]/50 rounded-full px-4 py-2 mb-6">
            <Leaf className="h-4 w-4 text-[#F5C518]" />
            <span className="text-[#F5C518] text-sm font-medium">Plantation au Cameroun</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Bienvenue chez <span className="text-[#F5C518]">SngFarm</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto">
            Une agriculture durable pour une meilleure alimentation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#produits" className="bg-[#F5C518] hover:bg-[#e5b500] text-[#1A1A1A] font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
              Découvrir nos produits
            </a>
            <a href="#contact" className="border-2 border-white text-white hover:bg-white hover:text-[#2D6A2F] font-semibold px-8 py-4 rounded-full transition-all">
              Nous contacter
            </a>
          </div>
        </div>
        <a href="#à-propos" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <ChevronDown className="h-8 w-8" />
        </a>
      </section>

      {/* ─── À PROPOS ─── */}
      <section id="à-propos" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#5AAB3A] font-semibold text-sm uppercase tracking-widest">Notre histoire</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ancrés dans la terre <br /><span className="text-[#2D6A2F]">camerounaise</span>
            </h2>
            <p className="text-[#4A4A4A] text-lg mb-5 leading-relaxed">
              SngFarm est une exploitation agricole camerounaise dédiée à la culture du <strong>maïs</strong> et du <strong>citron</strong>. 
              Fondée avec la passion du terroir local, nous travaillons chaque jour pour produire des récoltes de qualité, 
              dans le respect de la nature et des hommes.
            </p>
            <p className="text-[#4A4A4A] text-lg mb-8 leading-relaxed">
              Notre mission : nourrir les familles camerounaises avec des produits frais, 
              sains et cultivés durablement, tout en valorisant le savoir-faire agricole local.
            </p>
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2D6A2F]">10+</div>
                <div className="text-sm text-[#4A4A4A] mt-1">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2D6A2F]">50ha</div>
                <div className="text-sm text-[#4A4A4A] mt-1">De plantation</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#2D6A2F]">200+</div>
                <div className="text-sm text-[#4A4A4A] mt-1">Clients satisfaits</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img src="/cameroon-farm.jpg" alt="Ferme SngFarm au Cameroun" className="rounded-2xl shadow-2xl w-full h-96 object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-[#F5C518] rounded-2xl p-5 shadow-xl">
              <div className="text-[#1A1A1A] font-bold text-lg">100% Naturel</div>
              <div className="text-[#1A1A1A]/70 text-sm">Aucun pesticide chimique</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRODUITS ─── */}
      <section id="produits" className="py-24 px-6 bg-[#2D6A2F]" style={{ clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#F5C518] font-semibold text-sm uppercase tracking-widest">Ce que nous cultivons</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Nos produits
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">

            {/* Maïs */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl group hover:transform hover:scale-105 transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img src="/corn-field.jpg" alt="Maïs SngFarm" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[#F5C518] text-[#1A1A1A] font-bold px-3 py-1 rounded-full text-sm">
                  🌽 Maïs
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Maïs de Qualité</h3>
                <p className="text-[#4A4A4A] mb-5 leading-relaxed">
                  Notre maïs est cultivé sur des terres riches du Cameroun. Idéal pour la consommation humaine, 
                  l'alimentation animale et la transformation industrielle. Récolte deux fois par an.
                </p>
                <ul className="space-y-2">
                  {["Grain gros et bien formé", "Richesse nutritionnelle élevée", "Production en grande quantité", "Livraison locale disponible"].map(i => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                      <CheckCircle className="h-4 w-4 text-[#5AAB3A] shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Citron */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl group hover:transform hover:scale-105 transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img src="/lemon-tree.jpg" alt="Citrons SngFarm" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-[#D4E157] text-[#1A1A1A] font-bold px-3 py-1 rounded-full text-sm">
                  🍋 Citron
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Citrons Frais</h3>
                <p className="text-[#4A4A4A] mb-5 leading-relaxed">
                  Nos citrons sont gorgés de soleil et cueillis à maturité optimale. 
                  Juteux, parfumés, ils sont idéaux pour la cuisine, les jus, ou encore l'industrie cosmétique.
                </p>
                <ul className="space-y-2">
                  {["Juteux et très aromatiques", "Riches en vitamine C", "Cueillis à la main", "Conservation optimale"].map(i => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                      <CheckCircle className="h-4 w-4 text-[#5AAB3A] shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── GALERIE ─── */}
      <section id="galerie" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#5AAB3A] font-semibold text-sm uppercase tracking-widest">Nos champs</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Galerie <span className="text-[#2D6A2F]">photos</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden h-80 md:h-96 shadow-lg group">
            <img src="/hero-corn.jpg" alt="Champ de maïs" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden h-44 md:h-48 shadow-lg group">
            <img src="/hero-lemon.jpg" alt="Citrons frais" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden h-44 md:h-48 shadow-lg group">
            <img src="/cameroon-farm.jpg" alt="Ferme Cameroun" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden h-44 md:h-48 shadow-lg group">
            <img src="/corn-field.jpg" alt="Récolte maïs" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden h-44 md:h-48 shadow-lg group">
            <img src="/lemon-tree.jpg" alt="Citronniers" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* ─── POURQUOI NOUS ─── */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#F9F6F0] to-[#e8f5e9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#5AAB3A] font-semibold text-sm uppercase tracking-widest">Nos engagements</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Pourquoi choisir <span className="text-[#2D6A2F]">SngFarm ?</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Sprout, titre: "Agriculture Durable", desc: "Pratiques respectueuses de l'environnement, sans engrais chimiques nocifs." },
              { icon: Droplets, titre: "Irrigation Maîtrisée", desc: "Gestion optimale de l'eau pour des récoltes saines toute l'année." },
              { icon: Sun, titre: "Terroir Riche", desc: "Sols fertiles du Cameroun pour des produits gorgés de saveurs." },
              { icon: Users, titre: "Emploi Local", desc: "Nous valorisons les agriculteurs locaux et soutenons l'économie camerounaise." },
            ].map(({ icon: Icon, titre, desc }) => (
              <div key={titre} className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-shadow text-center">
                <div className="bg-[#2D6A2F]/10 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-5">
                  <Icon className="h-7 w-7 text-[#2D6A2F]" />
                </div>
                <h3 className="font-bold text-lg mb-2">{titre}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TÉMOIGNAGES ─── */}
      <section id="témoignages" className="py-24 px-6 bg-[#2D6A2F]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#F5C518] font-semibold text-sm uppercase tracking-widest">Ils nous font confiance</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Témoignages
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { nom: "Marie-Claire N.", role: "Commerçante, Yaoundé", texte: "J'achète le maïs de SngFarm depuis 3 ans. La qualité est incomparable, mes clients reviennent toujours pour ce maïs-là.", etoiles: 5 },
              { nom: "Jean-Paul E.", role: "Restaurateur, Douala", texte: "Les citrons sont toujours frais et très juteux. La livraison est rapide et le service clientèle est excellent. Je recommande vivement !", etoiles: 5 },
              { nom: "Fatima B.", role: "Agricultrice partenaire", texte: "SngFarm est un partenaire sérieux. Ils partagent leurs techniques durables et ça m'a vraiment aidée à améliorer ma propre production.", etoiles: 5 },
            ].map(({ nom, role, texte, etoiles }) => (
              <div key={nom} className="bg-white/10 backdrop-blur rounded-2xl p-7 border border-white/20">
                <div className="flex gap-1 mb-4">
                  {Array(etoiles).fill(0).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-[#F5C518] fill-[#F5C518]" />
                  ))}
                </div>
                <p className="text-white/90 italic mb-6 leading-relaxed">"{texte}"</p>
                <div>
                  <div className="text-white font-semibold">{nom}</div>
                  <div className="text-white/60 text-sm">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#5AAB3A] font-semibold text-sm uppercase tracking-widest">Contactez-nous</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Parlons <span className="text-[#2D6A2F]">ensemble</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          {/* Infos */}
          <div>
            <p className="text-[#4A4A4A] text-lg mb-10 leading-relaxed">
              Vous souhaitez commander nos produits, établir un partenariat ou simplement en savoir plus ? 
              Notre équipe est à votre disposition.
            </p>
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Téléphone", val: "+237 6XX XXX XXX" },
                { icon: Mail, label: "Email", val: "contact@sngfarm.cm" },
                { icon: MapPin, label: "Localisation", val: "Cameroun, Afrique Centrale" },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="bg-[#2D6A2F]/10 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-[#2D6A2F]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#4A4A4A] uppercase tracking-wide">{label}</div>
                    <div className="font-semibold">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Formulaire */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-[#5AAB3A] mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Message envoyé !</h3>
                <p className="text-[#4A4A4A]">Nous vous répondrons dans les plus brefs délais.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-[#2D6A2F] font-semibold hover:underline text-sm">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Votre nom</label>
                  <input
                    type="text"
                    required
                    value={formData.nom}
                    onChange={e => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D6A2F] focus:border-transparent transition"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D6A2F] focus:border-transparent transition"
                    placeholder="jean@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D6A2F] focus:border-transparent transition resize-none"
                    placeholder="Comment pouvons-nous vous aider ?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#2D6A2F] hover:bg-[#245225] text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105"
                >
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-[#1A1A1A] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="SngFarm" className="h-10 w-10 rounded-full object-cover border-2 border-[#F5C518]" />
            <div>
              <div className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>SngFarm</div>
              <div className="text-white/60 text-xs">Agriculture durable • Cameroun</div>
            </div>
          </div>
          <div className="text-white/50 text-sm text-center">
            © {new Date().getFullYear()} SngFarm. Tous droits réservés.
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <a href="#accueil" className="hover:text-[#F5C518] transition-colors">Accueil</a>
            <a href="#produits" className="hover:text-[#F5C518] transition-colors">Produits</a>
            <a href="#contact" className="hover:text-[#F5C518] transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
