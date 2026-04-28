// src/data/mockData.js
// Données mockées réalistes pour le Data Office

// --- KPI ---
export const kpiData = [
  {
    id: 1,
    value: 150,
    suffix: "+",
    label: "Pipelines actifs",
    description: "Pipelines de données en production sur Airflow",
    icon: "GitBranch"
  },
  {
    id: 2,
    value: 99.8,
    suffix: "%",
    label: "SLA Disponibilité",
    description: "Taux de disponibilité des données critiques",
    icon: "ShieldCheck"
  },
  {
    id: 3,
    value: 12,
    suffix: "",
    label: "Sources intégrées",
    description: "Sources de données connectées au Data Lake",
    icon: "Database"
  }
];

// --- Projets Data ---
export const projects = [
  {
    id: 1,
    title: "Migration Data Warehouse vers Snowflake",
    description: "Migration complète de l'entrepôt de données legacy Oracle vers Snowflake, incluant 200+ tables et 50 vues matérialisées.",
    longDescription: "Ce projet stratégique a permis de migrer l'intégralité de notre Data Warehouse depuis Oracle vers Snowflake Cloud. L'équipe a refondu les modèles de données, optimisé les requêtes et mis en place une architecture multi-cluster pour gérer les pics de charge. Résultat : temps de requête divisé par 10 et coûts réduits de 40%.",
    tags: ["Snowflake", "Migration"],
    status: "Terminé",
    date: "2025-03",
    impact: "Temps de requête ÷10, coûts -40%",
    team: "Data Engineering"
  },
  {
    id: 2,
    title: "Plateforme MLOps end-to-end",
    description: "Déploiement d'une plateforme MLOps pour industrialiser les modèles de Machine Learning avec MLflow et Airflow.",
    longDescription: "Mise en place d'une plateforme complète de Machine Learning Operations permettant aux Data Scientists de versionner leurs modèles, automatiser l'entraînement et déployer en production. Intégration avec Airflow pour l'orchestration et Snowflake pour le feature store.",
    tags: ["MLOps", "Airflow"],
    status: "Terminé",
    date: "2025-06",
    impact: "Déploiement modèles : 2 semaines → 2 jours",
    team: "Data Science"
  },
  {
    id: 3,
    title: "Transformation dbt - Couche Analytique",
    description: "Refonte de la couche de transformation avec dbt pour standardiser les modèles analytiques et améliorer la documentation.",
    longDescription: "Adoption de dbt comme outil de transformation central. 300+ modèles créés avec tests automatisés, documentation générée automatiquement et lineage complet. La couche analytique est désormais versionnée, testée et documentée.",
    tags: ["dbt", "Snowflake"],
    status: "Terminé",
    date: "2025-01",
    impact: "300+ modèles documentés et testés",
    team: "Analytics Engineering"
  },
  {
    id: 4,
    title: "Dashboards Direction Générale",
    description: "Création de 15 tableaux de bord Power BI pour le comité de direction, avec rafraîchissement automatique quotidien.",
    longDescription: "Conception et développement de dashboards stratégiques pour la Direction Générale couvrant les KPIs financiers, commerciaux et opérationnels. Mise en place d'un gateway Power BI avec rafraîchissement automatique et alertes en cas d'anomalie.",
    tags: ["Power BI"],
    status: "En cours",
    date: "2025-09",
    impact: "15 dashboards, 200+ utilisateurs actifs",
    team: "Business Intelligence"
  },
  {
    id: 5,
    title: "Data Quality Framework",
    description: "Implémentation d'un framework de qualité des données avec Great Expectations intégré aux pipelines Airflow.",
    longDescription: "Déploiement d'un framework complet de Data Quality basé sur Great Expectations. Plus de 500 règles de validation sont exécutées quotidiennement sur les pipelines critiques. Les anomalies sont détectées en temps réel et notifiées via Slack.",
    tags: ["Airflow", "dbt"],
    status: "Terminé",
    date: "2024-11",
    impact: "500+ règles de validation, détection temps réel",
    team: "Data Engineering"
  },
  {
    id: 6,
    title: "Data Catalog & Gouvernance",
    description: "Mise en place d'un catalogue de données centralisé pour améliorer la découvrabilité et la gouvernance des assets data.",
    longDescription: "Implémentation d'un Data Catalog permettant à tous les collaborateurs de rechercher, comprendre et accéder aux données de l'entreprise. Classification automatique des données sensibles (RGPD), lineage end-to-end et glossaire métier partagé.",
    tags: ["Snowflake", "Migration"],
    status: "En cours",
    date: "2025-08",
    impact: "100% des tables documentées, conformité RGPD",
    team: "Data Governance"
  },
  {
    id: 7,
    title: "Modèle de Churn Prediction",
    description: "Développement d'un modèle prédictif de désabonnement client avec un taux de précision de 92%.",
    longDescription: "Conception d'un modèle de Machine Learning pour prédire le churn client à 3 mois. Utilisation de XGBoost sur des features calculées dans Snowflake. Le modèle est déployé via la plateforme MLOps et recalculé hebdomadairement.",
    tags: ["MLOps", "Snowflake"],
    status: "Terminé",
    date: "2025-04",
    impact: "Précision 92%, réduction churn de 15%",
    team: "Data Science"
  },
  {
    id: 8,
    title: "Automatisation Reporting Financier",
    description: "Automatisation complète du reporting financier mensuel, réduisant le temps de production de 5 jours à 4 heures.",
    longDescription: "Refonte du processus de reporting financier mensuel. Les données sont extraites automatiquement de SAP, transformées via dbt et visualisées dans Power BI. Le processus qui prenait 5 jours manuels est désormais entièrement automatisé.",
    tags: ["Power BI", "dbt", "Airflow"],
    status: "Terminé",
    date: "2025-02",
    impact: "Temps de production : 5 jours → 4 heures",
    team: "Business Intelligence"
  },
  {
    id: 9,
    title: "Real-Time Streaming Pipeline",
    description: "Mise en place d'un pipeline de données en temps réel avec Kafka et Snowpipe pour les événements utilisateurs.",
    longDescription: "Architecture de streaming temps réel pour ingérer les événements utilisateurs (clics, navigations, transactions) via Kafka. Les données sont chargées en continu dans Snowflake via Snowpipe avec une latence inférieure à 60 secondes.",
    tags: ["Snowflake", "Airflow"],
    status: "En cours",
    date: "2025-10",
    impact: "Latence < 60s, 10M événements/jour",
    team: "Data Engineering"
  },
  {
    id: 10,
    title: "Self-Service Analytics Portal",
    description: "Portail en libre-service permettant aux équipes métier de créer leurs propres analyses sans dépendre du Data Office.",
    longDescription: "Développement d'un portail self-service connecté à Snowflake permettant aux utilisateurs métier d'explorer les données, créer des visualisations et partager des insights. Formation de 50 ambassadeurs data dans les équipes métier.",
    tags: ["Power BI", "Snowflake"],
    status: "En cours",
    date: "2025-11",
    impact: "50 ambassadeurs formés, +200% requêtes self-service",
    team: "Business Intelligence"
  }
];

// --- Tags disponibles pour le filtre ---
export const availableTags = ["Tous", "Snowflake", "dbt", "Airflow", "Power BI", "Migration", "MLOps"];

// --- Données pour les graphiques recharts ---
export const pipelineChartData = [
  { mois: "Jan", executions: 1200, succes: 1180, echecs: 20 },
  { mois: "Fév", executions: 1350, succes: 1320, echecs: 30 },
  { mois: "Mar", executions: 1500, succes: 1475, echecs: 25 },
  { mois: "Avr", executions: 1420, succes: 1400, echecs: 20 },
  { mois: "Mai", executions: 1600, succes: 1570, echecs: 30 },
  { mois: "Jun", executions: 1750, succes: 1720, echecs: 30 },
  { mois: "Jul", executions: 1680, succes: 1660, echecs: 20 },
  { mois: "Aoû", executions: 1400, succes: 1385, echecs: 15 },
  { mois: "Sep", executions: 1820, succes: 1790, echecs: 30 },
  { mois: "Oct", executions: 1950, succes: 1920, echecs: 30 },
  { mois: "Nov", executions: 2100, succes: 2070, echecs: 30 },
  { mois: "Déc", executions: 2250, succes: 2215, echecs: 35 }
];

export const sourceDistributionData = [
  { name: "ERP (SAP)", value: 35, color: "#2563EB" },
  { name: "CRM (Salesforce)", value: 25, color: "#7C3AED" },
  { name: "Marketing (HubSpot)", value: 15, color: "#059669" },
  { name: "Finance (Oracle)", value: 12, color: "#D97706" },
  { name: "RH (Workday)", value: 8, color: "#DC2626" },
  { name: "IoT / Capteurs", value: 5, color: "#6B7280" }
];

// --- Données équipe ---
export const teamMembers = [
  { id: 1, name: "Sophie Martin", role: "Head of Data", expertise: "Stratégie Data & Gouvernance" },
  { id: 2, name: "Thomas Dubois", role: "Lead Data Engineer", expertise: "Snowflake, Airflow, Kafka" },
  { id: 3, name: "Camille Leroy", role: "Senior Data Scientist", expertise: "ML, Python, MLflow" },
  { id: 4, name: "Antoine Moreau", role: "Analytics Engineer", expertise: "dbt, SQL, Data Modeling" },
  { id: 5, name: "Julie Bernard", role: "BI Developer", expertise: "Power BI, DAX, Data Viz" },
  { id: 6, name: "Maxime Petit", role: "Data Analyst", expertise: "SQL, Python, Statistiques" }
];

// --- Informations Hero ---
export const heroData = {
  title: "Data Office",
  subtitle: "Transformer la donnée en décisions",
  description: "Nous construisons l'infrastructure data de demain. Notre équipe de 15 experts conçoit, déploie et maintient les pipelines, modèles et dashboards qui alimentent la stratégie de l'entreprise."
};

// --- Options du formulaire ---
export const serviceOptions = [
  "Data Engineering",
  "Data Science",
  "Business Intelligence",
  "Data Governance",
  "Analytics Engineering",
  "Autre"
];

export const typeOptions = [
  "Nouveau projet",
  "Support technique",
  "Demande d'accès",
  "Formation",
  "Bug / Incident",
  "Autre"
];
