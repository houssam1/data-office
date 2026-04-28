# 🏢 Data Office — Vitrine Web

Application web React présentant le **Data Office**, son équipe, ses projets et ses indicateurs clés. Conçue comme une vitrine interne pour valoriser l'expertise data de l'entreprise.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![License](https://img.shields.io/badge/Licence-MIT-green)

---

## 🚀 Démarrage rapide

```bash
# 1. Cloner ou se placer dans le répertoire du projet
cd "WebSite Data"

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est accessible sur **http://localhost:5173**

> ⏱️ Installation et lancement en moins de 2 minutes.

---

## 📋 Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| **Navigation fixe** | Navbar avec liens actifs, scroll smooth entre sections, menu mobile responsive |
| **Hero + 3 KPI animés** | Compteurs animés au scroll (+150 pipelines, 99.8% SLA, 12 sources) |
| **Dashboard recharts** | BarChart des exécutions de pipelines + PieChart de répartition des sources |
| **Galerie de projets** | 10 projets filtrables par tags (Snowflake, dbt, Airflow, Power BI, Migration, MLOps) avec modale de détail |
| **Formulaire de contact** | Validation temps réel, 5 champs, compteur de demandes persisté en localStorage |
| **Dark mode** | Thème sombre/clair persisté en localStorage via React Context |
| **Responsive** | Design adaptatif mobile et desktop |

---

## 🎨 Personnalisation facile (3 endroits clés)

### 1. Données mockées — `src/data/mockData.js`
Toutes les données de l'application sont centralisées dans ce fichier unique. Modifiez les projets, KPIs, données de graphiques, membres de l'équipe, et options de formulaire.

```js
// Exemple : modifier un KPI
export const kpiData = [
  { id: 1, value: 150, suffix: "+", label: "Pipelines actifs", ... },
  // → Changez value, label, description selon vos chiffres réels
];
```

### 2. Couleur d'accent — `src/styles/variables.css`
L'accent principal est défini par une seule variable CSS. Changez-la pour adapter la couleur à votre charte graphique.

```css
:root {
  --accent: #2563EB;       /* Bleu par défaut */
  --accent-light: #3B82F6;
  --accent-dark: #1D4ED8;
}
/* Alternatives suggérées :
   Violet : #7C3AED / #8B5CF6 / #6D28D9
   Vert   : #059669 / #10B981 / #047857
*/
```

### 3. Textes du Hero — `src/data/mockData.js` → `heroData`
Personnalisez le titre, le sous-titre et la description affichés dans la section d'accueil.

```js
export const heroData = {
  title: "Data Office",
  subtitle: "Transformer la donnée en décisions",
  description: "Nous construisons l'infrastructure data de demain..."
};
```

---

## 🏗️ Architecture du projet

```
src/
├── App.jsx                          # Composant racine
├── main.jsx                         # Point d'entrée + ThemeProvider
├── index.css                        # Styles globaux et reset
│
├── context/
│   └── ThemeContext.jsx              # Contexte dark/light mode
│
├── data/
│   └── mockData.js                  # Toutes les données mockées
│
├── hooks/
│   ├── useLocalStorage.js           # Persistance localStorage
│   ├── useKPIAnimation.js           # Animation compteurs KPI
│   └── useFormValidation.js         # Validation formulaire
│
├── styles/
│   └── variables.css                # Design tokens (couleurs, typo, espacement)
│
└── components/
    ├── Navbar/                      # Navigation fixe + dark mode toggle
    ├── Hero/                        # Section héro avec CTA
    ├── KPISection/                  # 3 cartes KPI animées
    ├── Dashboard/                   # Graphiques recharts
    ├── ProjectGallery/              # Galerie filtrable + modale
    ├── ContactForm/                 # Formulaire validé + compteur
    └── Footer/                      # Footer minimaliste
```

---

## 🛠️ Stack technique

| Technologie | Usage |
|---|---|
| **React 19** | UI composants fonctionnels + hooks |
| **Vite 6** | Bundler et serveur de développement |
| **lucide-react** | Icônes SVG légères |
| **recharts** | Graphiques (BarChart, PieChart) |
| **CSS Custom Properties** | Theming dynamique (light/dark) |
| **localStorage** | Persistance du thème et du compteur de demandes |

> Aucun backend, aucune API externe, aucun appel réseau. 100% client-side.

---

## 📝 Notes techniques

- **Hooks personnalisés** : `useLocalStorage`, `useKPIAnimation` (IntersectionObserver + requestAnimationFrame), `useFormValidation` (validation temps réel)
- **Commentaires** en français sur les sections clés de chaque fichier
- **Données réalistes** : projets data crédibles (Snowflake, dbt, Airflow, Power BI), pas de Lorem ipsum
- **Animations** : compteurs KPI au scroll, transitions CSS, apparition fade-in-up
- **Responsive** : breakpoints à 640px et 768px
- Police **Inter** (Google Fonts) avec fallback system-ui

---
## 📝 Prompt de Génération
# MISSION
Génère une application web React déployable localement en Node.js, qui met en valeur :

[CHOIX DU SUJET — choisis-en UN] :
- Une expertise Data
- Un projet Data (ex: Migration Snowflake, plateforme MLOps)
- Une équipe Data (Data Office / Data Science / BI / Head Of Data)
- Un outil interne (Snowflake, dbt, Airflow, Power BI…)

Contexte (2-3 lignes) : [À COMPLÉTER]


# STACK TECHNIQUE
- Vite + React 18 (JS, hooks)
- CSS dynamique (CSS Modules ou CSS pur avec variables, classes conditionnelles)
- lucide-react pour les icônes
- recharts si dashboard avec graphiques
- localStorage pour la persistance
- Aucun backend, aucune API externe, aucun appel réseau
- Node 18+, npm


# FONCTIONNALITÉS OBLIGATOIRES
1. **Navigation** : navbar fixe avec liens actifs, scroll smooth entre sections, ou système d'onglets dynamique
2. **Hero + 3 KPI** réalistes (ex: "+150 pipelines", "99,8% SLA"), avec animation d'apparition
3. **Contenu dynamique** (au moins UN) :
    - Galerie filtrable par tags, OU
    - Timeline interactive cliquable, OU
    - Mini-dashboard recharts (BarChart + PieChart)
      Chaque item cliquable ouvre une vue de détail (modale ou section dédiée)
4. **Grille équipe/outil/stack** : 4+ cards avec avatars SVG ou initiales colorées
5. **Formulaire contrôlé** (Nom, Email, Service, Type, Message) avec validation temps réel, stockage localStorage, toast de succès, compteur de demandes
6. **Vue dédiée aux demandes stockées** : liste, suppression individuelle, "tout effacer" avec confirmation
7. **Dark mode** persistant (Context + localStorage)


# DESIGN
- Style sobre "corporate Data" : neutres + 1 couleur d'accent (bleu, violet ou vert)
- Police Inter ou system-ui
- Responsive mobile (≥ 375px) et desktop
- Micro-interactions douces (200-300ms), hover states
- Footer minimaliste


# QUALITÉ
- Composants fonctionnels, hooks personnalisés extraits (useLocalStorage)
- Données 100% mockées dans un fichier dédié, réalistes (pas de Lorem ipsum)
- Commentaires en français sur les sections clés
- Aucun warning console


# LIVRABLE
Projet complet avec README expliquant :
- npm install
- npm run dev (http://localhost:5173)
- les 3 endroits où personnaliser facilement (data, couleur d'accent, textes hero)

Doit être installable et lançable en moins de 5 minutes. Privilégie la solidité et le rendu visuel à la sur-ingénierie. Pas de tests, pas de CI.

## 📜 Licence

Projet interne — données simulées à des fins de démonstration.
