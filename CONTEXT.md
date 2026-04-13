# CVLab - Contexte du Projet

> **Version** : 1.0.0
> **Date** : Janvier 2026
> **Statut** : En développement

---

## Vision du Projet

**CVLab** est une plateforme tout-en-un d'accélération de carrière qui permet aux utilisateurs de :
1. **Créer** des CV professionnels avec un éditeur visuel assisté par IA
2. **Analyser** leurs CV pour optimisation ATS et feedback recruteur
3. **Découvrir** des offres d'emploi matchées avec leur profil
4. **Préparer** leurs candidatures (lettres de motivation, entretiens)
5. **Suivre** leurs candidatures dans un tableau de bord unifié

### Positionnement Marché

```
Concurrent direct : CV-Hub.net
Notre différenciation :
├── Prix plus accessibles (marché Afrique de l'Ouest)
├── Écosystème complet (CV + Offres + Candidatures)
├── Paiement Mobile Money (Orange, MTN, Wave, Moov)
├── Support WhatsApp intégré
└── Fonctionnalités exclusives (Red Flags, Matching IA)
```

---

## Stack Technique

### Frontend
| Technologie | Version | Usage |
|-------------|---------|-------|
| Next.js | 15+ | Framework React avec App Router |
| TypeScript | 5+ | Typage statique |
| Tailwind CSS | 4+ | Styles utilitaires |
| Radix UI | Latest | Composants accessibles |
| Zustand | 5+ | State management |
| React Query | 5+ | Data fetching & cache |
| Recharts | 3+ | Graphiques |
| Lucide React | Latest | Icônes |

### Backend
| Technologie | Version | Usage |
|-------------|---------|-------|
| Next.js API Routes | 15+ | API REST |
| Prisma | 6+ | ORM |
| PostgreSQL | 15+ | Base de données |
| NextAuth.js | 4+ | Authentification |
| Zod | 3+ | Validation |

### Services IA
| Service | Usage |
|---------|-------|
| Google Gemini | Génération de contenu CV, analyse |
| Anthropic Claude | Backup / fonctionnalités premium |

### Paiement
| Service | Usage |
|---------|-------|
| CinetPay | Mobile Money (Orange, MTN, Moov, Wave) + Visa/MC |

### Hébergement (Production)
| Service | Usage | Coût estimé |
|---------|-------|-------------|
| Contabo VPS | Serveur (4 vCPU, 8GB RAM) | ~6€/mois |
| PostgreSQL | Base de données (self-hosted) | Inclus |
| Redis | Cache (self-hosted) | Inclus |
| Nginx | Reverse proxy | Inclus |

### Développement Local
| Outil | Usage |
|-------|-------|
| ServBay | Environnement local Windows |
| Nginx | Reverse proxy local |
| PostgreSQL | Base locale |

---

## Architecture Globale

```
┌─────────────────────────────────────────────────────────────┐
│                         CVLab                                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   MODULES PRINCIPAUX                 │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │                                                      │   │
│  │  1. CV BUILDER          2. CV ANALYZER              │   │
│  │  ├── Éditeur visuel     ├── Score ATS               │   │
│  │  ├── Templates (10+)    ├── Red Flags               │   │
│  │  ├── Chat IA            ├── Recommandations         │   │
│  │  ├── Export PDF/Word    └── Benchmark               │   │
│  │  └── Personnalisation                               │   │
│  │                                                      │   │
│  │  3. JOB BOARD           4. APPLICATIONS             │   │
│  │  ├── Flux d'offres      ├── Suivi candidatures      │   │
│  │  ├── Matching IA        ├── Lettres motivation      │   │
│  │  ├── Alertes            ├── Prépa entretiens        │   │
│  │  └── Candidature 1-clic └── Statistiques            │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   MODULES SUPPORT                    │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │  Auth │ Paiement │ Notifications │ Admin │ Analytics │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Modèle Économique

### Système de Crédits (Jetons)

| Action | Coût en jetons |
|--------|----------------|
| Créer un CV (sans IA) | 0 |
| Amélioration IA (par section) | 2 |
| Génération complète IA | 10 |
| Export PDF sans filigrane | 3 |
| Analyse CV complète | 8 |
| Lettre de motivation | 5 |
| Préparation entretien | 10 |
| Matching offres (par lot de 10) | 2 |

### Packs de Crédits

| Pack | Crédits | Prix FCFA | Prix € |
|------|---------|-----------|--------|
| **Découverte** | 20 | 1,000 | ~1.50€ |
| **Standard** | 60 | 2,500 | ~3.80€ |
| **Pro** | 150 | 5,000 | ~7.60€ |
| **Premium** | 400 | 10,000 | ~15€ |

### Coûts Réels Estimés

| Action | Coût API IA | Marge |
|--------|-------------|-------|
| Génération CV complet | ~40 FCFA | 85% |
| Analyse CV | ~30 FCFA | 87% |
| Lettre motivation | ~25 FCFA | 88% |

---

## Cible Utilisateur

### Persona Principal : "Amara"
- **Âge** : 22-35 ans
- **Localisation** : Abidjan, Côte d'Ivoire
- **Situation** : Jeune diplômé ou professionnel en recherche
- **Budget** : Limité (1,000-5,000 FCFA pour un service)
- **Devices** : Smartphone principalement, PC au cybercafé
- **Besoins** :
  - CV professionnel rapidement
  - Trouver des offres d'emploi locales
  - Conseils pour se démarquer
  - Support en français

### Persona Secondaire : "Kouamé"
- **Âge** : 30-45 ans
- **Situation** : Professionnel confirmé, reconversion ou montée en grade
- **Budget** : Modéré (5,000-15,000 FCFA)
- **Besoins** :
  - CV premium/executive
  - Préparation entretiens
  - Coaching carrière

---

## Contraintes Techniques

### Performance
- Time to First Byte (TTFB) < 500ms
- Largest Contentful Paint (LCP) < 2.5s
- First Input Delay (FID) < 100ms
- Cumulative Layout Shift (CLS) < 0.1

### Sécurité
- HTTPS obligatoire
- Protection CSRF
- Rate limiting sur API
- Sanitization des inputs
- Pas de stockage de données bancaires

### Accessibilité
- WCAG 2.1 niveau AA
- Navigation clavier
- Lecteur d'écran compatible
- Contraste suffisant

### Mobile
- Mobile-first design
- PWA compatible (futur)
- Optimisé pour connexions lentes

---

## Roadmap

### Phase 1 : MVP (Semaines 1-4)
- [x] Setup projet Next.js
- [ ] Authentification (email/password)
- [ ] CV Builder basique (3 templates)
- [ ] Export PDF
- [ ] Intégration CinetPay
- [ ] Landing page

### Phase 2 : Core Features (Semaines 5-8)
- [ ] Éditeur CV complet (10 templates)
- [ ] Chat IA intégré
- [ ] Analyse CV avec score ATS
- [ ] Personnalisation avancée

### Phase 3 : Job Board (Semaines 9-12)
- [ ] Intégration APIs emploi
- [ ] Recherche et filtres
- [ ] Matching IA
- [ ] Alertes emploi

### Phase 4 : Polish (Semaines 13-16)
- [ ] Lettres de motivation
- [ ] Préparation entretiens
- [ ] Suivi candidatures
- [ ] Analytics utilisateur

### Phase 5 : Scale (Post-lancement)
- [ ] App mobile (React Native)
- [ ] API publique
- [ ] Partenariats entreprises
- [ ] Expansion régionale

---

## Équipe & Contacts

| Rôle | Responsabilité |
|------|----------------|
| Product Owner | Vision produit, priorités |
| Développeur Full-Stack | Code, architecture |
| Designer UI/UX | Maquettes, charte graphique |

---

## Documents Liés

- [CAHIER_DES_CHARGES.md](./CAHIER_DES_CHARGES.md) - Spécifications détaillées
- [CHARTE_GRAPHIQUE.md](./CHARTE_GRAPHIQUE.md) - Design system
- [API_DOCUMENTATION.md](./docs/API.md) - Documentation API
- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - Guide de déploiement

---

*Dernière mise à jour : Janvier 2026*
