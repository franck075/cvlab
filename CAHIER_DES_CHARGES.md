# CVLab - Cahier des Charges Fonctionnel

> **Version** : 1.0.0
> **Date** : Janvier 2026

---

## Table des Matières

1. [Parcours Utilisateur](#1-parcours-utilisateur)
2. [Écrans Publics](#2-écrans-publics)
3. [Écrans Authentification](#3-écrans-authentification)
4. [Écrans Dashboard](#4-écrans-dashboard)
5. [Module CV Builder](#5-module-cv-builder)
6. [Module Analyse CV](#6-module-analyse-cv)
7. [Module Offres d'Emploi](#7-module-offres-demploi)
8. [Module Candidatures](#8-module-candidatures)
9. [Module Paramètres](#9-module-paramètres)
10. [Écrans Admin](#10-écrans-admin)

---

## 1. Parcours Utilisateur

### 1.1 Parcours Nouveau Visiteur

```
Landing Page → Voir Démo → Inscription → Dashboard → Créer CV → Acheter Crédits → Exporter
     │                                       │
     └──────── Voir Pricing ─────────────────┘
```

### 1.2 Parcours Utilisateur Existant

```
Connexion → Dashboard → [Choisir Action]
                            │
              ┌─────────────┼─────────────┬─────────────┐
              ▼             ▼             ▼             ▼
         Créer CV     Voir Offres    Candidatures   Paramètres
              │             │             │
              ▼             ▼             ▼
         Exporter      Postuler      Statistiques
```

### 1.3 Parcours Achat

```
Action nécessitant crédits → Modal "Crédits insuffisants" → Page Pricing
     → Choisir Pack → Paiement CinetPay → Confirmation → Retour action
```

---

## 2. Écrans Publics

### 2.1 Landing Page (`/`)

#### Hero Section
```
┌─────────────────────────────────────────────────────────────┐
│  [Logo CVLab]                    [Fonctionnalités] [Tarifs] │
│                                  [Blog] [Connexion] [CTA]   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│     Créez votre CV professionnel                           │
│     en quelques minutes                                     │
│                                                             │
│     L'IA qui comprend votre parcours et valorise           │
│     vos compétences pour décrocher l'emploi idéal          │
│                                                             │
│     [Créer mon CV gratuitement]   [Voir la démo]           │
│                                                             │
│     ✓ Gratuit pour commencer  ✓ +50,000 utilisateurs       │
│                                                             │
│                    [Preview CV animé]                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Section Fonctionnalités
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Tout ce dont vous avez besoin                  │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ [Icon]      │  │ [Icon]      │  │ [Icon]      │         │
│  │ CV Builder  │  │ Analyse IA  │  │ Offres      │         │
│  │ Éditeur     │  │ Score ATS   │  │ d'emploi    │         │
│  │ intuitif    │  │ et conseils │  │ matchées    │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ [Icon]      │  │ [Icon]      │  │ [Icon]      │         │
│  │ Lettres     │  │ Entretiens  │  │ Suivi       │         │
│  │ motivation  │  │ préparés    │  │ candidatures│         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Section Comment ça marche
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              3 étapes pour décrocher votre job              │
│                                                             │
│     ①                    ②                    ③            │
│  Créez votre        Optimisez avec        Postulez aux     │
│  CV en 5 min        l'analyse IA          offres matchées  │
│                                                             │
│  [Illustration]     [Illustration]        [Illustration]   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Section Témoignages
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Ils ont trouvé leur emploi                     │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  "Grâce à CVLab, j'ai décroché mon premier CDI      │   │
│  │   en seulement 3 semaines !"                         │   │
│  │                                                      │   │
│  │   [Photo] Aminata K. - Développeuse, Abidjan        │   │
│  │   ⭐⭐⭐⭐⭐                                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [◀]  ● ○ ○ ○ ○  [▶]                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Section Pricing Preview
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Tarifs simples et transparents                 │
│                                                             │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐              │
│  │ Découverte│  │ Standard  │  │ Premium   │              │
│  │           │  │ POPULAIRE │  │           │              │
│  │  1,000 F  │  │  2,500 F  │  │ 10,000 F  │              │
│  │  20 jetons│  │  60 jetons│  │ 400 jetons│              │
│  │           │  │           │  │           │              │
│  │ [Choisir] │  │ [Choisir] │  │ [Choisir] │              │
│  └───────────┘  └───────────┘  └───────────┘              │
│                                                             │
│             Paiement sécurisé par CinetPay                  │
│         Orange Money • MTN • Wave • Visa • MC              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Footer
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  CVLab                    Produit        Ressources         │
│  Votre carrière           Fonctionnalités Blog             │
│  accélérée                Tarifs          FAQ               │
│                           Templates       Support           │
│  [LinkedIn] [Twitter]                                       │
│  [Facebook] [Instagram]   Légal          Contact            │
│                           CGU            hello@cvlab.ci     │
│  © 2026 CVLab             Confidentialité +225 XX XX XX XX │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 2.2 Page Tarifs (`/pricing`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation]                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│         Investissez dans votre carrière                     │
│    Achetez des crédits, utilisez-les quand vous voulez     │
│              Pas d'abonnement, pas d'engagement             │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  │             │  │  POPULAIRE  │  │             │  │             │
│  │  Découverte │  │  Standard   │  │    Pro      │  │  Premium    │
│  │             │  │             │  │             │  │             │
│  │   20 ⚡     │  │   60 ⚡     │  │   150 ⚡    │  │   400 ⚡    │
│  │  crédits    │  │  crédits    │  │  crédits    │  │  crédits    │
│  │             │  │             │  │             │  │             │
│  │  1,000 F    │  │  2,500 F    │  │  5,000 F    │  │  10,000 F   │
│  │  (~1.50€)   │  │  (~3.80€)   │  │  (~7.60€)   │  │  (~15€)     │
│  │             │  │             │  │             │  │             │
│  │ ✓ ~2 CV     │  │ ✓ ~6 CV     │  │ ✓ ~15 CV    │  │ ✓ ~40 CV    │
│  │ ✓ Export PDF│  │ ✓ Export PDF│  │ ✓ Export PDF│  │ ✓ Export PDF│
│  │ ✓ Analyse   │  │ ✓ Analyses  │  │ ✓ Illimité  │  │ ✓ Illimité  │
│  │   basique   │  │ ✓ Lettres   │  │ ✓ Entretiens│  │ ✓ Support   │
│  │             │  │             │  │             │  │   priorité  │
│  │             │  │             │  │             │  │             │
│  │ [Acheter]   │  │ [Acheter]   │  │ [Acheter]   │  │ [Acheter]   │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  💳 Moyens de paiement acceptés                     │   │
│  │                                                      │   │
│  │  [Orange Money] [MTN] [Moov] [Wave] [Visa] [MC]     │   │
│  │                                                      │   │
│  │  Paiement 100% sécurisé par CinetPay               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📊 Consommation des crédits                        │   │
│  │                                                      │   │
│  │  Action                          Crédits            │   │
│  │  ─────────────────────────────────────────          │   │
│  │  Créer un CV (sans IA)           0                  │   │
│  │  Amélioration IA (par section)   2                  │   │
│  │  Génération CV complète IA       10                 │   │
│  │  Export PDF sans filigrane       3                  │   │
│  │  Analyse CV complète             8                  │   │
│  │  Lettre de motivation            5                  │   │
│  │  Préparation entretien           10                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 2.3 Page Blog (`/blog`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation]                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    Blog CVLab                               │
│         Conseils carrière et astuces pour réussir          │
│                                                             │
│  Catégories: [Tous] [CV] [Entretien] [Recherche] [Tendances]│
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ [Image Article Featured]                              │ │
│  │                                                        │ │
│  │ TENDANCES                                   5 min     │ │
│  │ Les 10 compétences les plus recherchées en 2026      │ │
│  │                                                        │ │
│  │ Découvrez quelles compétences mettre en avant...     │ │
│  │                                                        │ │
│  │ [Lire l'article →]                                    │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │ [Image]     │  │ [Image]     │  │ [Image]     │        │
│  │             │  │             │  │             │        │
│  │ CV          │  │ ENTRETIEN   │  │ RECHERCHE   │        │
│  │ Comment     │  │ 20 questions│  │ LinkedIn:   │        │
│  │ structurer  │  │ fréquentes  │  │ optimiser   │        │
│  │ son CV      │  │ en entretien│  │ son profil  │        │
│  │             │  │             │  │             │        │
│  │ 3 min       │  │ 7 min       │  │ 4 min       │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
│  [Charger plus d'articles]                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Écrans Authentification

### 3.1 Page Connexion (`/auth/signin`)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [Logo CVLab]                                               │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │         Bon retour parmi nous !                     │   │
│  │                                                      │   │
│  │  Email                                               │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ votre@email.com                            │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Mot de passe                                       │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ ••••••••                              [👁] │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  [Se souvenir de moi]     [Mot de passe oublié ?]   │   │
│  │                                                      │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │             Se connecter                   │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  ─────────────── ou ───────────────                 │   │
│  │                                                      │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │  [G] Continuer avec Google                 │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Pas encore de compte ? [Créer un compte]           │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Page Inscription (`/auth/signup`)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [Logo CVLab]                                               │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │         Créez votre compte gratuitement             │   │
│  │                                                      │   │
│  │  Nom complet                                        │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ Jean Dupont                                │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Email                                               │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ votre@email.com                            │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Mot de passe                                       │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ ••••••••                              [👁] │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │  ████████░░ Moyen - Ajoutez un chiffre             │   │
│  │                                                      │   │
│  │  [✓] J'accepte les CGU et la politique de          │   │
│  │      confidentialité                                │   │
│  │                                                      │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │           Créer mon compte                 │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  ─────────────── ou ───────────────                 │   │
│  │                                                      │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │  [G] S'inscrire avec Google                │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Déjà un compte ? [Se connecter]                    │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Écrans Dashboard

### 4.1 Dashboard Principal (`/dashboard`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  Rechercher...                [🔔] [Avatar ▼]      │
├─────────────────────────────────────────────────────────────┤
│         │                                                   │
│ ┌─────┐ │  Bonjour, Jean ! 👋                              │
│ │ 🏠  │ │                                                   │
│ │Accueil│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ ├─────┤ │  │ ⚡ 45    │ │ 📄 3     │ │ 💼 12    │ │ 📊 78%   │
│ │ 📄  │ │  │ Crédits  │ │ CV créés │ │ Offres   │ │ Score    │
│ │Mes CV│ │  │          │ │          │ │ matchées │ │ moyen    │
│ ├─────┤ │  └──────────┘ └──────────┘ └──────────┘ └──────────┘
│ │ 💼  │ │                                                   │
│ │Offres│ │  Actions rapides                                 │
│ ├─────┤ │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │ 📝  │ │  │ [+]         │ │ [📊]        │ │ [💼]        │ │
│ │Candid│ │  │ Créer un   │ │ Analyser    │ │ Voir les    │ │
│ ├─────┤ │  │ nouveau CV  │ │ mon CV      │ │ offres      │ │
│ │ 🎤  │ │  └─────────────┘ └─────────────┘ └─────────────┘ │
│ │Entre.│ │                                                   │
│ ├─────┤ │  Mes CV récents                                   │
│ │ ⚙️  │ │  ┌─────────────────────────────────────────────┐ │
│ │Param.│ │  │ CV Développeur      [Éditer] [Analyser]    │ │
│ └─────┘ │  │ Modifié il y a 2h    Score: 85%             │ │
│         │  ├─────────────────────────────────────────────┤ │
│ ┌─────┐ │  │ CV Marketing         [Éditer] [Analyser]    │ │
│ │ 💳  │ │  │ Modifié hier         Score: 72%             │ │
│ │Acheter│  └─────────────────────────────────────────────┘ │
│ │crédits│                                                   │
│ └─────┘ │  Offres recommandées pour vous                   │
│         │  ┌─────────────────────────────────────────────┐ │
│         │  │ [Logo] Dev Senior @ Orange CI   92% match   │ │
│         │  │        Abidjan • CDI • 800K-1.2M FCFA       │ │
│         │  │        [Voir] [Postuler]                    │ │
│         │  └─────────────────────────────────────────────┘ │
│         │                                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Module CV Builder

### 5.1 Sélection Template (`/cv/new`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Retour]                        Étape 1/3 : Template     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│         Choisissez votre template                           │
│                                                             │
│  Filtres: [Tous] [Pro] [Créatif] [Minimal] [ATS-Friendly]  │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │             │  │  ⭐ POPULAIRE│  │             │        │
│  │ [Preview]   │  │ [Preview]   │  │ [Preview]   │        │
│  │             │  │             │  │             │        │
│  │ Classique   │  │ Moderne     │  │ Créatif     │        │
│  │ ATS-Friendly│  │ Élégant     │  │ Coloré      │        │
│  │             │  │             │  │             │        │
│  │ [Choisir]   │  │ [Choisir]   │  │ [Choisir]   │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │             │  │             │  │   PREMIUM   │        │
│  │ [Preview]   │  │ [Preview]   │  │ [Preview]   │        │
│  │             │  │             │  │             │        │
│  │ Corporate   │  │ Minimaliste │  │ Executive   │        │
│  │ Sobre       │  │ Épuré       │  │ Premium     │        │
│  │             │  │             │  │             │        │
│  │ [Choisir]   │  │ [Choisir]   │  │ [🔒 10 ⚡] │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
│  💡 Conseil: Les templates "ATS-Friendly" sont optimisés   │
│     pour passer les filtres automatiques des recruteurs    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Éditeur de CV (`/cv/[id]/edit`)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [← Mes CV]   Mon CV Développeur              [Enregistrer]  [⚡ Exporter]  │
├───────────────────┬─────────────────────────────────────────────────────────┤
│                   │                                                         │
│  💬 Assistant IA  │  ┌─────────────────────────────────────────────────┐   │
│  ─────────────────│  │                                                 │   │
│                   │  │          JEAN DUPONT                            │   │
│  Comment puis-je  │  │          Développeur Full-Stack                 │   │
│  vous aider ?     │  │                                                 │   │
│                   │  │  📧 jean@email.com                              │   │
│  ┌─────────────┐  │  │  📱 +225 07 00 00 00                           │   │
│  │ Améliore mon│  │  │  📍 Abidjan, Côte d'Ivoire                     │   │
│  │ résumé      │  │  │                                                 │   │
│  └─────────────┘  │  │  ─────────────────────────────────             │   │
│  ┌─────────────┐  │  │                                                 │   │
│  │ Ajoute une  │  │  │  EXPÉRIENCES                                   │   │
│  │ expérience  │  │  │                                                 │   │
│  └─────────────┘  │  │  Senior Developer           2022 - Présent     │   │
│  ┌─────────────┐  │  │  TechCorp CI                                   │   │
│  │ Optimise    │  │  │  • Développement d'applications web...         │   │
│  │ pour ATS    │  │  │  • Management d'une équipe de 5 devs...        │   │
│  └─────────────┘  │  │                                                 │   │
│                   │  │  ─────────────────────────────────             │   │
│  ─────────────────│  │                                                 │   │
│  📝 Message       │  │  COMPÉTENCES                                   │   │
│  ┌─────────────┐  │  │                                                 │   │
│  │ Écrivez...  │  │  │  React  Node.js  TypeScript  PostgreSQL       │   │
│  └─────────────┘  │  │                                                 │   │
│  [Envoyer 2⚡]   │  └─────────────────────────────────────────────────┘   │
│                   │                                                         │
│  ─────────────────│  ┌──────────────────────────────────────────────────┐  │
│  📊 Score ATS     │  │  🎨 Personnalisation                            │  │
│  ┌─────────────┐  │  │                                                  │  │
│  │    78%      │  │  │  Couleur      [████████] [████] [████] [+]     │  │
│  │  ████████░░ │  │  │  Police       [Inter ▼]                        │  │
│  └─────────────┘  │  │  Taille       [11pt ▼]                         │  │
│  [Voir détails]   │  │  Espacement   [Normal ▼]                       │  │
│                   │  │                                                  │  │
│                   │  └──────────────────────────────────────────────────┘  │
├───────────────────┴─────────────────────────────────────────────────────────┤
│  Sections: [+ Expérience] [+ Formation] [+ Compétences] [+ Langues] [+ ...]│
└─────────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Modal Export (`/cv/[id]/edit` - Modal)

```
┌─────────────────────────────────────────────────────────────┐
│                                                    [X]      │
│                                                             │
│              Exporter votre CV                              │
│                                                             │
│  Format                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐          │
│  │  📄 PDF             │  │  📝 Word            │          │
│  │  Recommandé         │  │  Éditable           │          │
│  │  [● Sélectionné]    │  │  [○ Sélectionner]   │          │
│  └─────────────────────┘  └─────────────────────┘          │
│                                                             │
│  Options                                                    │
│  [✓] Sans filigrane (3 ⚡)                                  │
│  [✓] Optimisé ATS                                          │
│  [ ] Inclure photo                                         │
│                                                             │
│  ─────────────────────────────────────────                 │
│  Total: 3 ⚡                    Solde: 45 ⚡               │
│  ─────────────────────────────────────────                 │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Télécharger (3 ⚡)                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6. Module Analyse CV

### 6.1 Page Analyse (`/cv/[id]/analyze`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Mon CV]                         Analyse de votre CV     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Pour quel poste souhaitez-vous optimiser votre CV ?       │
│                                                             │
│  Titre du poste *                                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Développeur Full-Stack                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Description du poste (optionnel mais recommandé)          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Collez ici la description de l'offre d'emploi...    │   │
│  │                                                      │   │
│  │                                                      │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  💡 Plus la description est détaillée, plus l'analyse     │
│     sera précise et personnalisée                          │
│                                                             │
│  ─────────────────────────────────────────                 │
│  Coût: 8 ⚡                         Solde: 45 ⚡           │
│  ─────────────────────────────────────────                 │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Lancer l'analyse (8 ⚡)                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Résultats Analyse (`/cv/[id]/analysis/[analysisId]`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Retour]                         Résultats d'analyse     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │      ┌───────────┐                                  │   │
│  │      │    78     │     Score Global                 │   │
│  │      │   /100    │     Bon - Quelques améliorations │   │
│  │      └───────────┘     recommandées                 │   │
│  │                                                      │   │
│  │  ████████████████████████████░░░░░░░░░░  78%        │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │ Technique   │ │ Expérience  │ │ ATS         │          │
│  │    85%      │ │    72%      │ │    80%      │          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  ✅ Points forts                                    │   │
│  │                                                      │   │
│  │  • Expérience technique solide en développement web │   │
│  │  • Compétences bien alignées avec le poste         │   │
│  │  • Structure du CV claire et lisible               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  ⚠️ Points à améliorer                              │   │
│  │                                                      │   │
│  │  • Manque de chiffres dans les réalisations        │   │
│  │  • Mots-clés manquants: "CI/CD", "Docker"          │   │
│  │  • Résumé professionnel trop générique             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🚨 Red Flags Recruteur                             │   │
│  │                                                      │   │
│  │  🔴 Gap de 6 mois inexpliqué (Jan-Juin 2023)       │   │
│  │     → Ajoutez une explication ou activité          │   │
│  │                                                      │   │
│  │  🟡 "Leadership" mentionné sans exemple concret    │   │
│  │     → Ajoutez une réalisation chiffrée             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [Améliorer avec l'IA (2⚡)] [Télécharger le rapport]      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Module Offres d'Emploi

### 7.1 Recherche Offres (`/jobs`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation Dashboard]                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 🔍 Rechercher un emploi...                    [🔎]  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Filtres: [Lieu ▼] [Contrat ▼] [Expérience ▼] [Salaire ▼] │
│           [Remote ○]  [Mes matchs uniquement ○]            │
│                                                             │
│  243 offres trouvées           Trier par: [Pertinence ▼]   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Logo]  Développeur Full-Stack           92% match │   │
│  │          Orange Côte d'Ivoire                       │   │
│  │                                                      │   │
│  │  📍 Abidjan   💼 CDI   💰 800K-1.2M FCFA          │   │
│  │  🕐 Publié il y a 2 jours                          │   │
│  │                                                      │   │
│  │  React • Node.js • PostgreSQL • Docker              │   │
│  │                                                      │   │
│  │  [Voir l'offre]  [♡ Sauvegarder]  [Postuler →]     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Logo]  Tech Lead Frontend              87% match  │   │
│  │          MTN Côte d'Ivoire                          │   │
│  │                                                      │   │
│  │  📍 Abidjan   💼 CDI   💰 1M-1.5M FCFA            │   │
│  │  🕐 Publié il y a 5 jours                          │   │
│  │                                                      │   │
│  │  Vue.js • TypeScript • Leadership                   │   │
│  │                                                      │   │
│  │  [Voir l'offre]  [♡ Sauvegarder]  [Postuler →]     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [Charger plus d'offres]                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 7.2 Détail Offre (`/jobs/[id]`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Retour aux offres]                                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Logo Orange]                                      │   │
│  │                                                      │   │
│  │  Développeur Full-Stack                             │   │
│  │  Orange Côte d'Ivoire                               │   │
│  │                                                      │   │
│  │  📍 Abidjan, Côte d'Ivoire                         │   │
│  │  💼 CDI - Temps plein                              │   │
│  │  💰 800,000 - 1,200,000 FCFA / mois                │   │
│  │  🕐 Publié le 15 janvier 2026                      │   │
│  │                                                      │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │  92% de match avec votre CV                 │   │   │
│  │  │  ████████████████████░░  Excellent match   │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  [Postuler maintenant]  [♡ Sauvegarder]            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📋 Description du poste                            │   │
│  │                                                      │   │
│  │  Nous recherchons un développeur Full-Stack        │   │
│  │  passionné pour rejoindre notre équipe Digital...  │   │
│  │                                                      │   │
│  │  Missions:                                          │   │
│  │  • Développer des applications web performantes    │   │
│  │  • Collaborer avec les équipes produit et design   │   │
│  │  • Participer aux revues de code...                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🎯 Compétences recherchées                         │   │
│  │                                                      │   │
│  │  ✅ React        Vous avez cette compétence        │   │
│  │  ✅ Node.js      Vous avez cette compétence        │   │
│  │  ✅ PostgreSQL   Vous avez cette compétence        │   │
│  │  ⚠️ Docker       Manquante sur votre CV            │   │
│  │  ⚠️ Kubernetes   Manquante sur votre CV            │   │
│  │                                                      │   │
│  │  [Adapter mon CV pour cette offre (2⚡)]            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📝 Postuler avec CVLab                             │   │
│  │                                                      │   │
│  │  CV à utiliser: [CV Développeur ▼]                 │   │
│  │                                                      │   │
│  │  [ ] Générer une lettre de motivation (5⚡)        │   │
│  │  [ ] Préparer l'entretien (10⚡)                   │   │
│  │                                                      │   │
│  │  [Postuler maintenant]                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 7.3 Alertes Emploi (`/jobs/alerts`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation Dashboard]                      [+ Créer alerte]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Mes alertes emploi                                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🔔 Développeur React - Abidjan          [Actif ●]  │   │
│  │                                                      │   │
│  │  Mots-clés: React, Frontend, JavaScript             │   │
│  │  Lieu: Abidjan                                       │   │
│  │  Contrat: CDI, CDD                                  │   │
│  │  Fréquence: Quotidienne                             │   │
│  │                                                      │   │
│  │  Dernière alerte: 3 nouvelles offres (hier)         │   │
│  │                                                      │   │
│  │  [Modifier]  [Voir les offres]  [🗑️ Supprimer]     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🔔 Tech Lead - Remote              [Désactivé ○]   │   │
│  │                                                      │   │
│  │  Mots-clés: Tech Lead, Engineering Manager          │   │
│  │  Lieu: Remote                                        │   │
│  │  Contrat: CDI                                       │   │
│  │  Fréquence: Hebdomadaire                            │   │
│  │                                                      │   │
│  │  [Modifier]  [Activer]  [🗑️ Supprimer]             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 8. Module Candidatures

### 8.1 Suivi Candidatures (`/applications`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation]                           [+ Nouvelle candid.]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Mes candidatures                                           │
│                                                             │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │  3   │ │  5   │ │  2   │ │  1   │ │  4   │             │
│  │ En   │ │Envoyé│ │Entre-│ │Offre │ │Refusé│             │
│  │attente│ │      │ │ tien │ │      │ │      │             │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘             │
│                                                             │
│  Filtres: [Tous ▼] [Récent ▼]                  🔍 Rechercher│
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Logo]  Développeur Full-Stack                     │   │
│  │          Orange CI                                   │   │
│  │                                                      │   │
│  │  Status: 🟡 ENTRETIEN PRÉVU                         │   │
│  │  Postulé le: 10 janvier 2026                        │   │
│  │  Entretien: 25 janvier 2026 à 10h00                 │   │
│  │                                                      │   │
│  │  [Voir détails] [Préparer entretien] [Mettre à jour]│   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Logo]  Tech Lead                                   │   │
│  │          MTN CI                                      │   │
│  │                                                      │   │
│  │  Status: 🔵 ENVOYÉ                                  │   │
│  │  Postulé le: 8 janvier 2026                         │   │
│  │  Relance suggérée: dans 3 jours                     │   │
│  │                                                      │   │
│  │  [Voir détails] [Relancer]                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 8.2 Lettre de Motivation (`/applications/[id]/cover-letter`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Retour]                         Générer lettre motivation│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Candidature pour: Développeur Full-Stack @ Orange CI      │
│                                                             │
│  CV utilisé: [CV Développeur ▼]                            │
│                                                             │
│  Ton de la lettre                                          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │ Formel      │ │ Dynamique   │ │ Créatif     │          │
│  │ [● Choisi]  │ │ [○]         │ │ [○]         │          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                             │
│  Points à mettre en avant (optionnel)                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Ma passion pour l'innovation, mon expérience en    │   │
│  │ télécoms...                                         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ─────────────────────────────────────────                 │
│  Coût: 5 ⚡                         Solde: 45 ⚡           │
│  ─────────────────────────────────────────                 │
│                                                             │
│  [Générer ma lettre (5⚡)]                                 │
│                                                             │
│  ═══════════════════════════════════════════════════════   │
│                                                             │
│  📝 Votre lettre de motivation                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  Madame, Monsieur,                                  │   │
│  │                                                      │   │
│  │  Passionné par le développement web et fort de     │   │
│  │  5 années d'expérience dans le secteur des         │   │
│  │  télécommunications, je souhaite mettre mes        │   │
│  │  compétences au service d'Orange Côte d'Ivoire...  │   │
│  │                                                      │   │
│  │  [Contenu éditable...]                              │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [Régénérer (5⚡)]  [Copier]  [Télécharger PDF]            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 8.3 Préparation Entretien (`/applications/[id]/interview`)

```
┌─────────────────────────────────────────────────────────────┐
│  [← Retour]                         Préparer mon entretien  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🎤 Entretien: Développeur Full-Stack @ Orange CI          │
│  📅 25 janvier 2026 à 10h00                                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  ❓ Questions fréquentes                             │   │
│  │                                                      │   │
│  │  1. "Parlez-moi de vous"                            │   │
│  │     💡 Réponse suggérée:                            │   │
│  │     "Je suis développeur Full-Stack avec 5 ans     │   │
│  │     d'expérience. J'ai notamment travaillé sur..." │   │
│  │     [Voir plus]                                     │   │
│  │                                                      │   │
│  │  2. "Pourquoi Orange ?"                             │   │
│  │     💡 Réponse suggérée:                            │   │
│  │     "Orange est un leader de l'innovation en       │   │
│  │     Afrique de l'Ouest. Je suis particulièrement..."│   │
│  │     [Voir plus]                                     │   │
│  │                                                      │   │
│  │  3. "Votre plus grand défi technique ?"             │   │
│  │     [Voir la réponse suggérée]                      │   │
│  │                                                      │   │
│  │  [Voir les 10 questions →]                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🛠️ Questions techniques probables                  │   │
│  │                                                      │   │
│  │  • Expliquez le cycle de vie d'un composant React  │   │
│  │  • Comment optimisez-vous les performances Node.js?│   │
│  │  • Décrivez votre approche pour le testing         │   │
│  │                                                      │   │
│  │  [Voir toutes les questions techniques →]           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  🙋 Questions à poser au recruteur                  │   │
│  │                                                      │   │
│  │  • Comment est structurée l'équipe technique ?     │   │
│  │  • Quels sont les projets prioritaires cette année?│   │
│  │  • Comment se passe le processus d'onboarding ?    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [🔄 Régénérer (10⚡)]  [📥 Télécharger PDF]               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 9. Module Paramètres

### 9.1 Profil (`/settings/profile`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation]                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Paramètres                                                 │
│                                                             │
│  [Profil] [Crédits] [Notifications] [Sécurité]            │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  ┌─────────┐                                        │   │
│  │  │ [Photo] │  [Changer la photo]                   │   │
│  │  └─────────┘                                        │   │
│  │                                                      │   │
│  │  Nom complet                                        │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ Jean Dupont                                │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Email                                               │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ jean@email.com                             │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Téléphone                                          │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │ +225 07 00 00 00                           │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  [Enregistrer les modifications]                    │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 Crédits (`/settings/credits`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation]                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Paramètres                                                 │
│                                                             │
│  [Profil] [Crédits] [Notifications] [Sécurité]            │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  Votre solde: ⚡ 45 crédits                         │   │
│  │                                                      │   │
│  │  [Acheter des crédits]                              │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Historique des transactions                                │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Date         Action              Crédits  Solde    │   │
│  │  ─────────────────────────────────────────────────  │   │
│  │  15/01/26    Achat Pack Standard  +60      105      │   │
│  │  14/01/26    Export CV PDF        -3       45       │   │
│  │  14/01/26    Analyse CV           -8       48       │   │
│  │  13/01/26    Amélioration IA      -2       56       │   │
│  │  10/01/26    Achat Pack Découverte +20     58       │   │
│  │  ...                                                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Historique des paiements                                   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Date         Pack           Montant    Status      │   │
│  │  ─────────────────────────────────────────────────  │   │
│  │  15/01/26    Standard       2,500 F    ✅ Payé     │   │
│  │  10/01/26    Découverte     1,000 F    ✅ Payé     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 10. Écrans Admin

### 10.1 Dashboard Admin (`/admin`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo] Admin CVLab                      [Voir le site] [👤]│
├─────────────────────────────────────────────────────────────┤
│         │                                                   │
│ ┌─────┐ │  Vue d'ensemble                                  │
│ │ 📊  │ │                                                   │
│ │Stats│ │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ ├─────┤ │  │ 12,543   │ │ 3,421    │ │ 156,000 F│ │ 89%     │
│ │ 👥  │ │  │ Utilisat.│ │ CV créés │ │ Revenus  │ │ Satisf. │
│ │Users│ │  │ +12% ↑   │ │ +8% ↑    │ │ ce mois  │ │         │
│ ├─────┤ │  └──────────┘ └──────────┘ └──────────┘ └──────────┘
│ │ 📄  │ │                                                   │
│ │ CV  │ │  ┌─────────────────────────────────────────────┐ │
│ ├─────┤ │  │  📈 Évolution des inscriptions              │ │
│ │ 💳  │ │  │                                              │ │
│ │Paiem│ │  │  [Graphique ligne - 30 derniers jours]     │ │
│ ├─────┤ │  │                                              │ │
│ │ 📝  │ │  └─────────────────────────────────────────────┘ │
│ │Blog │ │                                                   │
│ ├─────┤ │  Activité récente                                │
│ │ ⚙️  │ │  ┌─────────────────────────────────────────────┐ │
│ │Config│ │  │ • Jean D. a créé un CV (il y a 5 min)      │ │
│ └─────┘ │  │ • Marie K. a acheté Pack Pro (il y a 12 min)│ │
│         │  │ • 3 nouvelles inscriptions (cette heure)    │ │
│         │  └─────────────────────────────────────────────┘ │
│         │                                                   │
└─────────────────────────────────────────────────────────────┘
```

### 10.2 Gestion Utilisateurs (`/admin/users`)

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation Admin]                                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Utilisateurs                           [Exporter CSV]      │
│                                                             │
│  🔍 Rechercher...        [Plan ▼] [Status ▼] [Date ▼]      │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Nom           Email              Plan    Crédits  │   │
│  │  ─────────────────────────────────────────────────  │   │
│  │  Jean Dupont   jean@email.com     PRO     45 ⚡    │   │
│  │  Marie Koné    marie@email.com    FREE    5 ⚡     │   │
│  │  Amadou Diallo amadou@email.com   PREMIUM 120 ⚡   │   │
│  │  ...                                                │   │
│  │                                                      │   │
│  │  [◀] Page 1 / 125 [▶]                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Annexes

### A. États et Transitions

#### Statuts Candidature
```
TO_APPLY → APPLIED → INTERVIEW → OFFER → ACCEPTED
                  ↘           ↘
                   REJECTED    REJECTED
```

#### Statuts Paiement
```
PENDING → SUCCESS
       ↘
        FAILED
```

### B. Règles Métier

1. **Crédits** : Ne peuvent jamais être négatifs
2. **Export PDF** : Filigrane si crédits insuffisants
3. **Analyse CV** : Maximum 1 analyse simultanée
4. **Alertes emploi** : Maximum 5 par utilisateur FREE, illimité PRO

### C. Limites Techniques

| Ressource | Limite FREE | Limite PRO |
|-----------|-------------|------------|
| CV stockés | 3 | Illimité |
| Alertes emploi | 5 | Illimité |
| Historique analyses | 30 jours | Illimité |
| Export/mois | 5 | Illimité |

---

*Dernière mise à jour : Janvier 2026*
