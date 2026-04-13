"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  Heart,
  Share2,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Sparkles,
  FileText,
  Calendar,
  DollarSign,
  Users,
  Globe,
  Send,
  BookmarkPlus,
  Loader2,
  X,
  Copy,
  Check,
  Mail,
  MessageCircle,
  Linkedin,
  Twitter,
  Facebook,
} from "lucide-react";

// Sample job detail (would come from API in production)
const SAMPLE_JOB = {
  id: "1",
  title: "Développeur Full-Stack React/Node.js",
  company: "TechCorp Africa",
  companyLogo: undefined,
  companyDescription:
    "TechCorp Africa est une entreprise leader dans le développement de solutions technologiques innovantes pour le marché africain. Nous croyons en la puissance de la technologie pour transformer les entreprises et améliorer la vie des gens.",
  location: "Abidjan, Côte d'Ivoire",
  isRemote: true,
  contractType: "CDI",
  experienceLevel: "CONFIRMED",
  salaryMin: 800000,
  salaryMax: 1200000,
  salaryCurrency: "XOF",
  description: `Nous recherchons un développeur Full-Stack expérimenté pour rejoindre notre équipe dynamique. Vous travaillerez sur des projets innovants en utilisant les dernières technologies web.

**Vos missions principales :**
• Concevoir et développer des applications web modernes avec React et Node.js
• Participer à la définition de l'architecture technique des projets
• Écrire du code propre, testé et maintenable
• Collaborer avec les équipes produit et design
• Mentorer les développeurs juniors de l'équipe
• Participer aux revues de code et aux rituels agiles

**Environnement technique :**
• Frontend: React, TypeScript, Next.js, TailwindCSS
• Backend: Node.js, Express, PostgreSQL
• DevOps: Docker, GitHub Actions, AWS
• Méthodologie: Agile/Scrum`,
  requirements: [
    "Minimum 3 ans d'expérience en développement web",
    "Maîtrise de React et de l'écosystème JavaScript/TypeScript",
    "Expérience avec Node.js et les bases de données SQL",
    "Connaissance des bonnes pratiques de développement (tests, CI/CD)",
    "Capacité à travailler en équipe et à communiquer efficacement",
    "Français courant, anglais technique",
  ],
  niceToHave: [
    "Expérience avec Next.js et les SSR/SSG",
    "Connaissance de Docker et des environnements cloud (AWS, GCP)",
    "Contribution à des projets open source",
    "Expérience en leadership technique",
  ],
  benefits: [
    "Salaire compétitif avec bonus annuel",
    "Télétravail flexible (3 jours/semaine)",
    "Mutuelle santé premium",
    "Budget formation annuel",
    "MacBook Pro dernière génération",
    "Tickets restaurant",
    "Équipe internationale et multiculturelle",
  ],
  skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
  postedAt: "2026-01-28",
  deadline: "2026-02-28",
  isFeatured: true,
  matchScore: 92,
  applicantsCount: 24,
  viewsCount: 156,
};

// Format salary
function formatSalary(min?: number, max?: number, currency: string = "XOF"): string {
  if (!min && !max) return "À négocier";

  const format = (n: number) => new Intl.NumberFormat("fr-FR").format(n);

  if (min && max) {
    return `${format(min)} - ${format(max)} ${currency}/mois`;
  }
  if (min) return `À partir de ${format(min)} ${currency}/mois`;
  if (max) return `Jusqu'à ${format(max)} ${currency}/mois`;
  return "À négocier";
}

// Format date
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Days until deadline
function daysUntil(dateStr: string): number {
  const date = new Date(dateStr);
  const now = new Date();
  return Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function JobDetailPage() {
  const router = useRouter();
  const [isApplying, setIsApplying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showCoverLetterModal, setShowCoverLetterModal] = useState(false);
  const [isGeneratingLetter, setIsGeneratingLetter] = useState(false);
  const [isAdaptingCV, setIsAdaptingCV] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const job = SAMPLE_JOB;
  const daysLeft = daysUntil(job.deadline);

  // Copier le lien
  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Partager sur les réseaux sociaux
  const shareOnSocial = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Offre d'emploi: ${job.title} chez ${job.company}`);

    const urls: Record<string, string> = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://api.whatsapp.com/send?text=${text}%20${url}`,
      email: `mailto:?subject=${text}&body=Découvrez cette offre: ${url}`,
    };

    if (urls[platform]) {
      window.open(urls[platform], "_blank", "width=600,height=400");
    }
    setShowShareModal(false);
  };

  // Adapter le CV
  const handleAdaptCV = async () => {
    setIsAdaptingCV(true);
    // Simulation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsAdaptingCV(false);
    // Redirection vers l'éditeur CV avec les suggestions
    router.push("/dashboard/cvs/1?adapt=true&jobId=" + job.id);
  };

  // Générer une lettre de motivation
  const handleGenerateLetter = async () => {
    setIsGeneratingLetter(true);
    setShowCoverLetterModal(true);

    // Simulation de génération IA
    await new Promise((resolve) => setTimeout(resolve, 3000));

    setGeneratedLetter(`Objet : Candidature au poste de ${job.title}

Madame, Monsieur,

Votre offre d'emploi pour le poste de ${job.title} a immédiatement retenu mon attention. Fort de mes 3 années d'expérience en développement web et de ma passion pour les technologies innovantes, je suis convaincu de pouvoir apporter une réelle valeur ajoutée à votre équipe chez ${job.company}.

Au cours de mon parcours, j'ai eu l'opportunité de développer des compétences solides en React, Node.js et TypeScript, que vous recherchez pour ce poste. J'ai notamment contribué à plusieurs projets impliquant la conception d'architectures scalables et la mise en place de bonnes pratiques de développement.

Ce qui me motive particulièrement dans cette opportunité, c'est la vision de ${job.company} pour le marché africain et la possibilité de travailler sur des projets innovants au sein d'une équipe multiculturelle.

Je serais ravi de discuter de ma candidature lors d'un entretien et de vous démontrer comment mon profil peut répondre à vos attentes.

Dans l'attente de votre retour, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

[Votre nom]`);

    setIsGeneratingLetter(false);
  };

  // Postuler maintenant
  const handleApply = async () => {
    setShowApplyModal(true);
  };

  const submitApplication = async () => {
    setIsApplying(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsApplying(false);
    setShowApplyModal(false);
    // Afficher confirmation
    alert("Candidature envoyée avec succès !");
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link href="/dashboard/jobs">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux offres
        </Button>
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Company Logo */}
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                  {job.companyLogo ? (
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  ) : (
                    <Building2 className="w-8 h-8 text-gray-400" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="text-xl font-bold text-gray-900">
                          {job.title}
                        </h1>
                        {job.isFeatured && (
                          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                            À la une
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-600 font-medium">{job.company}</p>
                    </div>

                    {/* Match Score */}
                    {job.matchScore && (
                      <div
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold ${
                          job.matchScore >= 80
                            ? "bg-green-100 text-green-700"
                            : job.matchScore >= 60
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <Sparkles className="w-4 h-4" />
                        {job.matchScore}% compatible
                      </div>
                    )}
                  </div>

                  {/* Meta info */}
                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    {job.isRemote && (
                      <Badge variant="secondary">
                        <Globe className="w-3 h-3 mr-1" />
                        Télétravail possible
                      </Badge>
                    )}
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.contractType}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Publié le {formatDate(job.postedAt)}
                    </span>
                  </div>

                  {/* Salary */}
                  <div className="mt-4 flex items-center gap-2 text-lg font-semibold text-primary">
                    <DollarSign className="w-5 h-5" />
                    {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Description du poste
              </h2>
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
                {job.description}
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Profil recherché
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-800 mb-2">
                    Compétences requises
                  </h3>
                  <ul className="space-y-2">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-medium text-gray-800 mb-2">
                    Bonus appréciés
                  </h3>
                  <ul className="space-y-2">
                    {job.niceToHave.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Sparkles className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Avantages
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {job.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 rounded-lg bg-green-50 text-sm"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Company */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                À propos de {job.company}
              </h2>
              <p className="text-sm text-gray-700">{job.companyDescription}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Espacement amélioré */}
        <div className="space-y-6">
          {/* Apply Card */}
          <Card className="sticky top-24 shadow-lg border-2 border-primary/10">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Deadline warning */}
                {daysLeft <= 7 && daysLeft > 0 && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 text-amber-700 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>Plus que {daysLeft} jour{daysLeft > 1 ? "s" : ""} pour postuler !</span>
                  </div>
                )}

                {/* Apply button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleApply}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Postuler maintenant
                </Button>

                {/* Quick actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsSaved(!isSaved)}
                  >
                    {isSaved ? (
                      <Heart className="w-4 h-4 mr-2 fill-red-500 text-red-500" />
                    ) : (
                      <BookmarkPlus className="w-4 h-4 mr-2" />
                    )}
                    {isSaved ? "Sauvegardé" : "Sauvegarder"}
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setShowShareModal(true)}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Partager
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">
                      {job.applicantsCount}
                    </p>
                    <p className="text-xs text-gray-500">Candidats</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">
                      {job.viewsCount}
                    </p>
                    <p className="text-xs text-gray-500">Vues</p>
                  </div>
                </div>

                {/* Deadline */}
                <div className="flex items-center gap-2 text-sm text-gray-600 pt-4 border-t">
                  <Calendar className="w-4 h-4" />
                  <span>Date limite: {formatDate(job.deadline)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Matching Card - Avec espacement amélioré */}
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-gray-900">Analyse IA</h3>
              </div>
              <p className="text-sm text-gray-600 mb-5">
                Votre CV correspond à <span className="font-semibold text-primary">{job.matchScore}%</span> de cette offre.
                Optimisez votre candidature avec nos outils IA.
              </p>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleAdaptCV}
                  disabled={isAdaptingCV}
                >
                  {isAdaptingCV ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4 mr-2" />
                      Adapter mon CV
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleGenerateLetter}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Générer une lettre
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Similar jobs */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Offres similaires
              </h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Link
                    key={i}
                    href={`/dashboard/jobs/${i + 10}`}
                    className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <p className="font-medium text-sm text-gray-900 line-clamp-1">
                      Développeur Frontend React
                    </p>
                    <p className="text-xs text-gray-500">StartupCI • Abidjan</p>
                  </Link>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-2">
                Voir plus
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Partager l&apos;offre</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowShareModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Copy Link */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Copier le lien
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={typeof window !== "undefined" ? window.location.href : ""}
                    readOnly
                    className="flex-1 px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 truncate"
                  />
                  <Button variant="outline" onClick={handleCopyLink}>
                    {copiedLink ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Social Share Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => shareOnSocial("linkedin")}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  <Linkedin className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-sm">LinkedIn</span>
                </button>
                <button
                  onClick={() => shareOnSocial("twitter")}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-sky-50 hover:border-sky-200 transition-colors"
                >
                  <Twitter className="h-5 w-5 text-sky-500" />
                  <span className="font-medium text-sm">Twitter</span>
                </button>
                <button
                  onClick={() => shareOnSocial("facebook")}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  <Facebook className="h-5 w-5 text-blue-700" />
                  <span className="font-medium text-sm">Facebook</span>
                </button>
                <button
                  onClick={() => shareOnSocial("whatsapp")}
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-200 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-sm">WhatsApp</span>
                </button>
                <button
                  onClick={() => shareOnSocial("email")}
                  className="col-span-2 flex items-center justify-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <Mail className="h-5 w-5 text-gray-600" />
                  <span className="font-medium text-sm">Envoyer par email</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Postuler à cette offre</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowApplyModal(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4">
                {/* Job recap */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                </div>

                {/* CV Selection */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Sélectionnez votre CV
                  </label>
                  <select className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    <option value="1">CV Développeur Full-Stack (modifié il y a 2 jours)</option>
                    <option value="2">CV Chef de Projet (modifié il y a 1 semaine)</option>
                  </select>
                </div>

                {/* Cover Letter */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Lettre de motivation (optionnelle)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Ajoutez un message personnalisé pour le recruteur..."
                    className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                  <button
                    onClick={handleGenerateLetter}
                    className="mt-2 text-sm text-primary font-medium hover:underline flex items-center gap-1"
                  >
                    <Sparkles className="w-4 h-4" />
                    Générer avec l&apos;IA
                  </button>
                </div>

                {/* Match score */}
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Excellente correspondance</p>
                    <p className="text-sm text-gray-600">Votre CV correspond à {job.matchScore}% de cette offre</p>
                  </div>
                </div>

                {/* Submit buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowApplyModal(false)}
                  >
                    Annuler
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={submitApplication}
                    disabled={isApplying}
                  >
                    {isApplying ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer ma candidature
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Cover Letter Modal */}
      {showCoverLetterModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Lettre de motivation</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowCoverLetterModal(false);
                    setGeneratedLetter(null);
                  }}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {isGeneratingLetter ? (
                <div className="text-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <p className="text-gray-600">Génération de votre lettre de motivation personnalisée...</p>
                  <p className="text-sm text-gray-500 mt-2">Analyse de l&apos;offre et de votre profil en cours</p>
                </div>
              ) : generatedLetter ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4 max-h-[400px] overflow-auto">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                      {generatedLetter}
                    </pre>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => navigator.clipboard.writeText(generatedLetter)}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copier
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setGeneratedLetter(null);
                        handleGenerateLetter();
                      }}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Régénérer
                    </Button>
                    <Button className="flex-1" onClick={() => {
                      setShowCoverLetterModal(false);
                      // Ouvrir l'éditeur de lettres avec la lettre générée
                      router.push("/dashboard/cover-letters?generated=true");
                    }}>
                      <FileText className="w-4 h-4 mr-2" />
                      Utiliser
                    </Button>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
