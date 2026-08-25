// ============================================
// MAIN.JS — Données + logique du site Vitrine Lomé
// ============================================
// Pour ajouter une boutique : copie un bloc {...}, change les infos, ajoute une virgule après.
// "premium: true" = la boutique s'affiche en haut avec le badge doré.

const CATEGORIES = [
  { id: "mode",         nom: "Mode & Friperie",    icone: "👗", image: "./mode.svg" },
  { id: "alimentation", nom: "Alimentation",        icone: "🍲", image: "./alimentation.svg" },
  { id: "electronique", nom: "Électronique",        icone: "📱", image: "./electronique.svg" },
  { id: "beaute",       nom: "Beauté & Coiffure",   icone: "✂️", image: "./beaute.svg" },
  { id: "maison",       nom: "Maison & Déco",       icone: "🛋️", image: "./maison.svg" },
  { id: "services",     nom: "Services",            icone: "🛠️", image: "./services.svg" },
];

const BOUTIQUES = [
  { id: "fafali-store", nom: "Fafali Store", categorie: "mode", premium: true, description: "Friperie spécialisée en vêtements tendance homme et femme : articles en lin, t-shirts et polos coton 100%, casquettes de marque.", quartier: "Agbavi, Lomé", horaires: "Lun–Sam, 8h–19h", whatsapp: "22892239823", image: "./fafali-store.svg" },
  { id: "general-business", nom: "General Business", categorie: "mode", premium: false, description: "Friperie tout fourni : jupes, tops, jeans, bobs et plus. Vêtements tendance à petits prix pour hommes et femmes.", quartier: "Kégué, près de la station Somayaf, Lomé", horaires: "Lun–Sam, 8h–19h", whatsapp: "22892041507", image: "./general-business.svg" },
  { id: "so-chic-ariane", nom: "So Chic Ariane Fashion", categorie: "mode", premium: true, description: "Vente de chaussures, vêtements et accessoires chics et tendances. Spécialiste des petites tailles (XS–M). Livraison nationale et internationale disponible.", quartier: "Lomé", horaires: "Lun–Sam, 9h–19h", whatsapp: "22891366229", image: "./so-chic-ariane.svg" },
  { id: "frip-shop-togo", nom: "Frip Shop Togo", categorie: "mode", premium: false, description: "Commerce de friperie avec une large sélection de vêtements pour tous les goûts et toutes les tailles.", quartier: "Lomé", horaires: "Lun–Sam, 8h–18h", whatsapp: "22898564625", image: "./frip-shop-togo.svg" },
  { id: "boutique-blazers-avedji", nom: "Blazers & Costumes Avedji", categorie: "mode", premium: false, description: "Spécialiste des costumes et blazers pour hommes à Lomé. Large choix de coupes classiques et modernes pour toutes les occasions.", quartier: "Avedji, en face de l'église presbytérienne, Lomé", horaires: "Lun–Sam, 9h–19h", whatsapp: "22891976460", image: "./boutique-blazers-avedji.svg" },
  { id: "laklinik-barber", nom: "La'Klinik Barber Shop", categorie: "beaute", premium: true, description: "Barbershop de référence à Lomé : coupes dégradées, styles afro, soin de barbe, teinture et traitements capillaires. Prise de rendez-vous par WhatsApp.", quartier: "Djidjolé, Lomé", horaires: "Tous les jours", whatsapp: "22890622221", image: "./laklinik-barber.svg" },
  { id: "the-hair-corner", nom: "The Hair Corner", categorie: "beaute", premium: false, description: "Salon spécialisé coiffures naturelles et nappy : soins vapeur, brushings, tresses, tissages. RDV par WhatsApp.", quartier: "Avenue de la Paix, en face de la direction Moov Africa, Lomé", horaires: "Mar–Sam, 8h–18h", whatsapp: "22892582520", image: "./the-hair-corner.svg" },
  { id: "abiba-coiffure", nom: "Abiba Coiffure", categorie: "beaute", premium: false, description: "Salon nouvelle génération pour hommes et femmes, ouvert depuis 2010. Coiffures africaines, soins capillaires et équipements haut de gamme.", quartier: "Carrefour Novissi, Lomé", horaires: "Mar–Sam, 8h–21h", whatsapp: "22890108220", image: "./abiba-coiffure.svg" },
  { id: "le-philipat", nom: "Le Philipat", categorie: "alimentation", premium: false, description: "Restaurant et service traiteur : cuisine italienne et française, plats du jour, buffets, cocktails et réceptions sur commande.", quartier: "Rue de l'Ogou, face au Lycée Français, Nyékonakpoè, Lomé", horaires: "Lun–Sam, 12h–22h", whatsapp: "22890040642", image: "./le-philipat.svg" },
  { id: "resto-chez-dayovo", nom: "Bar Resto Chez Dayovo", categorie: "alimentation", premium: false, description: "Restaurant et service traiteur pour vos événements : mariages, anniversaires, cérémonies. Plats locaux et internationaux. Livraison possible.", quartier: "Boulevard Félix Houphouët-Boigny, Lomé", horaires: "Tous les jours, 7h–22h", whatsapp: "22892235598", image: "./resto-chez-dayovo.svg" },
  { id: "phone-accessories-house", nom: "Phone Accessories House", categorie: "electronique", premium: false, description: "Vente de téléphones, tablettes et accessoires électroniques, en gros et au détail. Conseils personnalisés selon vos besoins.", quartier: "Avenue Maman N'Danida, Lomé", horaires: "Ouvert tous les jours", whatsapp: "22891222991", image: "./phone-accessories-house.svg" },
  { id: "meuble-made-in-togo", nom: "Meuble Made in Togo", categorie: "maison", premium: false, description: "Fabrication et vente de meubles artisanaux togolais : salons, chambres, mobilier sur mesure en bois local.", quartier: "Lomé", horaires: "Lun–Sam, 8h–18h", whatsapp: "22892974153", image: "./meuble-made-in-togo.svg" },
  { id: "meuble-togo", nom: "Meuble Togo", categorie: "maison", premium: false, description: "Vente de meubles et accompagnement immobilier. Livraison à domicile pour particuliers et entreprises.", quartier: "Lomé", horaires: "Lun–Sam, 8h–18h", whatsapp: "22892515608", image: "./meuble-togo.svg" },
  { id: "electricien-adidogome", nom: "Électricien Adidogomé", categorie: "services", premium: false, description: "Réparation d'appareils électroménagers : ventilateurs, réfrigérateurs, rebobinage de moteurs. Intervention rapide et tarifs clairs.", quartier: "Adidogomé Sagbado, Lomé", horaires: "Tous les jours, sur appel", whatsapp: "22897560432", image: "./electricien-adidogome.svg" },
];

function creerLienWhatsapp(numero, nomBoutique) {
  const message = encodeURIComponent(`Bonjour, je vous contacte via Vitrine Lomé au sujet de "${nomBoutique}".`);
  return `https://wa.me/${numero}?text=${message}`;
}

// Formate un numéro togolais (228XXXXXXXX) en +228 XX XX XX XX
function formaterNumero(numero) {
  const local = numero.replace(/^228/, "");
  const groupes = local.match(/.{1,2}/g) || [];
  return `+228 ${groupes.join(" ")}`;
}

function creerCarteBoutique(b) {
  const badge = b.premium ? `<span class="badge-premium">⭐ En avant</span>` : "";
  return `
    <div class="bout-card">
      ${badge}
      <a href="boutique.html?id=${b.id}">
        <div class="img-wrap"><img src="${b.image}" alt="${b.nom}" style="width:100%;height:100%;object-fit:cover;"></div>
      </a>
      <div class="contenu">
        <h3><a href="boutique.html?id=${b.id}">${b.nom}</a></h3>
        <div class="quartier">${b.quartier}</div>
        <p class="desc">${b.description}</p>
        <p class="numero">${formaterNumero(b.whatsapp)}</p>
        <a class="btn-whatsapp" href="${creerLienWhatsapp(b.whatsapp, b.nom)}" target="_blank" rel="noopener">
          📞 WhatsApp
        </a>
      </div>
    </div>`;
}

function creerCarteCategorie(c) {
  return `
    <a class="cat-card" href="categorie.html?id=${c.id}">
      <div class="icone">${c.icone}</div>
      <div class="nom">${c.nom}</div>
    </a>`;
}

function trierPremiumDabord(liste) {
  return [...liste].sort((a, b) => (b.premium === true) - (a.premium === true));
}

// ===== Page d'accueil =====
function initAccueil() {
  const catGrid = document.getElementById("cat-grid");
  const boutGrid = document.getElementById("bout-grid-vedette");
  if (catGrid) catGrid.innerHTML = CATEGORIES.map(creerCarteCategorie).join("");
  if (boutGrid) {
    const vedettes = trierPremiumDabord(BOUTIQUES).slice(0, 6);
    boutGrid.innerHTML = vedettes.map(creerCarteBoutique).join("");
  }

  const form = document.getElementById("search-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("search-input").value.trim();
      if (q) window.location.href = `categorie.html?q=${encodeURIComponent(q)}`;
    });
  }
}

// ===== Page catégorie =====
function initCategorie() {
  const params = new URLSearchParams(window.location.search);
  const catId = params.get("id");
  const q = (params.get("q") || "").toLowerCase();
  const cat = CATEGORIES.find((c) => c.id === catId);

  const titre = document.getElementById("titre-categorie");
  if (titre) {
    titre.textContent = cat ? `${cat.icone} ${cat.nom}` : q ? `Résultats pour « ${q} »` : "Toutes les boutiques";
  }

  let resultats = BOUTIQUES;
  if (catId) resultats = resultats.filter((b) => b.categorie === catId);
  if (q) resultats = resultats.filter((b) => b.nom.toLowerCase().includes(q) || b.description.toLowerCase().includes(q));
  resultats = trierPremiumDabord(resultats);

  const grid = document.getElementById("bout-grid");
  if (grid) {
    grid.innerHTML = resultats.length
      ? resultats.map(creerCarteBoutique).join("")
      : `<p style="color: var(--texte-doux);">Aucune boutique trouvée pour le moment. Reviens bientôt !</p>`;
  }
}

// ===== Page fiche boutique =====
function initFicheBoutique() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const b = BOUTIQUES.find((x) => x.id === id);
  const container = document.getElementById("fiche-boutique");
  if (!container) return;

  if (!b) {
    container.innerHTML = `
      <div style="text-align:center; padding: 40px 0;">
        <p style="font-size: 1.2rem; margin-bottom: 20px;">Cette boutique est introuvable, ou le lien est incomplet.</p>
        <a class="btn-cta" href="index.html">← Retour à l'accueil</a>
      </div>`;
    return;
  }

  const cat = CATEGORIES.find((c) => c.id === b.categorie);
  document.title = `${b.nom} — Vitrine Lomé`;
  container.innerHTML = `
    ${b.premium ? '<span class="badge-premium" style="position:static; display:inline-block; margin-bottom:12px;">⭐ En avant</span>' : ""}
    <h1 style="font-family: var(--font-display); font-size: 2rem; margin-bottom: 8px;">${b.nom}</h1>
    <p style="color: var(--texte-doux); margin-bottom: 20px;">${cat ? cat.icone + " " + cat.nom : ""} · ${b.quartier}</p>
    <div class="img-wrap" style="border-radius: var(--radius); margin-bottom: 24px; aspect-ratio: 16/9; overflow:hidden;">
      <img src="${b.image}" alt="${b.nom}" style="width:100%;height:100%;object-fit:cover;">
    </div>
    <p style="margin-bottom: 20px; font-size: 1.05rem;">${b.description}</p>
    <p style="margin-bottom: 8px; color: var(--creme-200);"><strong>Horaires :</strong> ${b.horaires}</p>
    <p style="margin-bottom: 20px; color: var(--marigot-400, #F5BC5F); font-weight: 600; font-size: 1.05rem;">${formaterNumero(b.whatsapp)}</p>
    <a class="btn-whatsapp" style="font-size: 1rem; padding: 12px 24px;" href="${creerLienWhatsapp(b.whatsapp, b.nom)}" target="_blank" rel="noopener">
      📞 Contacter sur WhatsApp
    </a>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  initAccueil();
  initCategorie();
  initFicheBoutique();
});
