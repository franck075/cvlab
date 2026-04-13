"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Bookmark,
  BookmarkCheck,
  Heart,
  MessageCircle,
  Copy,
  Check,
  ChevronUp,
  BookOpen,
  ArrowRight,
  Linkedin,
  Twitter,
  Facebook,
} from "lucide-react";

// Sample article data (in production, fetch from API)
const articlesData: Record<string, {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    bio: string;
    avatar?: string;
  };
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  views: number;
  likes: number;
  comments: number;
}> = {
  "rediger-cv-parfait-2024": {
    id: "1",
    slug: "rediger-cv-parfait-2024",
    title: "Comment rédiger le CV parfait en 2024",
    excerpt: "Découvrez les meilleures pratiques pour créer un CV qui se démarque auprès des recruteurs et des systèmes ATS.",
    content: `
## Introduction

Dans un marché de l'emploi de plus en plus compétitif, avoir un CV qui se démarque est essentiel. En 2024, les recruteurs utilisent des systèmes ATS (Applicant Tracking Systems) pour filtrer les candidatures. Votre CV doit donc être optimisé pour ces outils tout en restant attractif pour les lecteurs humains.

## 1. Structurez votre CV de manière claire

La structure de votre CV est fondamentale. Voici les sections essentielles :

### Informations personnelles
- Nom complet
- Coordonnées (email professionnel, téléphone)
- Localisation (ville/pays)
- Lien LinkedIn (optionnel mais recommandé)

### Résumé professionnel
Un paragraphe de 3-4 lignes qui résume votre profil, vos compétences clés et vos objectifs. C'est la première chose que les recruteurs liront.

### Expériences professionnelles
Listez vos expériences de la plus récente à la plus ancienne. Pour chaque poste :
- Titre du poste
- Nom de l'entreprise
- Dates (mois/année)
- 3-5 réalisations concrètes avec des chiffres

### Formation
Incluez vos diplômes pertinents avec les dates d'obtention.

### Compétences
Listez vos compétences techniques et soft skills les plus pertinentes.

## 2. Optimisez pour les ATS

Les systèmes ATS scannent votre CV à la recherche de mots-clés. Voici comment optimiser :

- **Utilisez les mots-clés de l'offre d'emploi** : Reprenez les termes exacts utilisés dans la description du poste
- **Évitez les tableaux et graphiques** : Les ATS ont du mal à les lire
- **Utilisez un format simple** : PDF ou Word, avec des polices standard
- **Nommez clairement vos sections** : "Expériences professionnelles" plutôt que "Mon parcours"

## 3. Quantifiez vos réalisations

Les recruteurs adorent les chiffres. Au lieu de dire "J'ai géré une équipe", dites :

> "Gestion d'une équipe de 8 personnes avec une amélioration de 25% de la productivité en 6 mois"

## 4. Personnalisez pour chaque candidature

Ne envoyez jamais le même CV pour toutes vos candidatures. Adaptez :
- Votre résumé professionnel
- L'ordre de vos compétences
- Les expériences mises en avant

## 5. Soignez la présentation

Un CV professionnel doit être :
- **Aéré** : Utilisez des marges et espaces suffisants
- **Cohérent** : Même police, même style partout
- **Court** : 1-2 pages maximum
- **Sans fautes** : Relisez plusieurs fois !

## Conclusion

Un CV réussi est un CV qui répond aux attentes des ATS tout en captant l'attention des recruteurs. Prenez le temps de le personnaliser pour chaque candidature et quantifiez vos réalisations.

Utilisez notre outil CVLab pour créer un CV professionnel optimisé ATS en quelques minutes !
    `,
    author: {
      name: "Marie Koné",
      role: "Experte RH & Recrutement",
      bio: "15 ans d'expérience en recrutement. J'aide les candidats à décrocher leur emploi idéal.",
    },
    category: "CV & Candidature",
    tags: ["CV", "ATS", "Recrutement", "Conseils", "Emploi"],
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-20",
    readTime: 8,
    views: 2450,
    likes: 187,
    comments: 34,
  },
  "entretien-embauche-reussir": {
    id: "2",
    slug: "entretien-embauche-reussir",
    title: "10 conseils pour réussir votre entretien d'embauche",
    excerpt: "Préparez-vous efficacement pour votre prochain entretien avec ces conseils d'experts RH.",
    content: `
## Introduction

L'entretien d'embauche est l'étape décisive de votre recherche d'emploi. Une bonne préparation peut faire toute la différence.

## 1. Recherchez l'entreprise

Avant l'entretien, informez-vous sur :
- L'histoire de l'entreprise
- Ses valeurs et sa culture
- Ses produits/services
- Son actualité récente

## 2. Préparez vos réponses

Anticipez les questions classiques :
- "Parlez-moi de vous"
- "Pourquoi cette entreprise ?"
- "Quelles sont vos forces/faiblesses ?"
- "Où vous voyez-vous dans 5 ans ?"

## 3. Soignez votre présentation

- Habillez-vous de manière professionnelle
- Arrivez 10-15 minutes en avance
- Apportez plusieurs copies de votre CV

## Conclusion

La clé d'un entretien réussi est la préparation. Entraînez-vous et restez confiant !
    `,
    author: {
      name: "Amadou Diallo",
      role: "Coach Carrière",
      bio: "J'accompagne les professionnels dans leur développement de carrière depuis 10 ans.",
    },
    category: "Entretien",
    tags: ["Entretien", "Embauche", "Préparation", "Conseils"],
    publishedAt: "2024-01-10",
    readTime: 6,
    views: 1820,
    likes: 142,
    comments: 28,
  },
};

// Related articles
const relatedArticles = [
  {
    slug: "entretien-embauche-reussir",
    title: "10 conseils pour réussir votre entretien d'embauche",
    category: "Entretien",
    readTime: 6,
  },
  {
    slug: "lettre-motivation-efficace",
    title: "Rédiger une lettre de motivation qui fait la différence",
    category: "CV & Candidature",
    readTime: 7,
  },
  {
    slug: "competences-demandees-afrique",
    title: "Les compétences les plus demandées en Afrique de l'Ouest",
    category: "Marché de l'emploi",
    readTime: 10,
  },
];

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const pathname = usePathname();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const article = articlesData[resolvedParams.slug];

  useEffect(() => {
    if (article) {
      setLikesCount(article.likes);
    }
  }, [article]);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      setReadProgress(progress);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GA4 Event tracking (simulation)
  const trackEvent = (eventName: string, params: Record<string, string>) => {
    // In production, use gtag
    console.log("GA4 Event:", eventName, params);
    // window.gtag?.('event', eventName, params);
  };

  const handleShare = (platform: string) => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const title = article?.title || "";

    const shareUrls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    };

    trackEvent("share", { method: platform, content_type: "article", item_id: article?.id || "" });
    window.open(shareUrls[platform], "_blank", "width=600,height=400");
  };

  const handleCopyLink = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    await navigator.clipboard.writeText(url);
    setCopied(true);
    trackEvent("share", { method: "copy_link", content_type: "article", item_id: article?.id || "" });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
    trackEvent("like", { content_type: "article", item_id: article?.id || "" });
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    trackEvent("bookmark", { content_type: "article", item_id: article?.id || "" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-gray-900 mb-2">Article non trouvé</h1>
            <p className="text-gray-500 mb-6">
              L&apos;article que vous recherchez n&apos;existe pas.
            </p>
            <Link href="/blog">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au blog
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-primary to-blue-600 transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b sticky top-1 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CV</span>
                </div>
                <span className="font-bold text-xl text-gray-900">CVLab</span>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/jobs" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Offres d&apos;emploi
                </Link>
                <Link href="/blog" className="text-primary font-medium">
                  Blog
                </Link>
              </nav>
              <div className="flex items-center gap-3">
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm">Connexion</Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm">S&apos;inscrire</Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Article Header */}
        <div className="bg-gradient-to-br from-primary via-blue-600 to-indigo-700 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-200 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au blog
            </Link>

            <Badge className="bg-white/20 text-white border-white/30 mb-4">
              {article.category}
            </Badge>

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {article.title}
            </h1>

            <p className="text-xl text-blue-100 mb-8 max-w-3xl">
              {article.excerpt}
            </p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-6 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
                  {article.author.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{article.author.name}</p>
                  <p className="text-sm text-blue-200">{article.author.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-blue-200">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readTime} min de lecture
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sticky Social Sidebar */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <button
                  onClick={handleLike}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isLiked
                      ? "bg-red-500 text-white"
                      : "bg-white shadow-md hover:shadow-lg text-gray-600 hover:text-red-500"
                  }`}
                  title="J'aime"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                </button>
                <span className="block text-center text-sm text-gray-500">
                  {likesCount}
                </span>

                <button
                  onClick={handleBookmark}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isBookmarked
                      ? "bg-primary text-white"
                      : "bg-white shadow-md hover:shadow-lg text-gray-600 hover:text-primary"
                  }`}
                  title="Sauvegarder"
                >
                  {isBookmarked ? (
                    <BookmarkCheck className="w-5 h-5" />
                  ) : (
                    <Bookmark className="w-5 h-5" />
                  )}
                </button>

                <div className="h-px bg-gray-200 my-4" />

                <button
                  onClick={() => handleShare("twitter")}
                  className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-[#1DA1F2] transition-all"
                  title="Partager sur Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </button>

                <button
                  onClick={() => handleShare("linkedin")}
                  className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-[#0A66C2] transition-all"
                  title="Partager sur LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </button>

                <button
                  onClick={() => handleShare("facebook")}
                  className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-[#1877F2] transition-all"
                  title="Partager sur Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </button>

                <button
                  onClick={handleCopyLink}
                  className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center text-gray-600 hover:text-primary transition-all"
                  title="Copier le lien"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
            </aside>

            {/* Article Content */}
            <article className="lg:col-span-7">
              <Card className="shadow-lg border-0">
                <CardContent className="p-8 md:p-12">
                  {/* Article Body */}
                  <div
                    className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:font-semibold prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-blockquote:border-l-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-strong:text-gray-900"
                    dangerouslySetInnerHTML={{
                      __html: article.content
                        .replace(/## /g, '<h2>')
                        .replace(/### /g, '<h3>')
                        .replace(/\n\n/g, '</p><p>')
                        .replace(/\n- /g, '</p><ul><li>')
                        .replace(/\n> /g, '</p><blockquote>')
                        .replace(/<\/blockquote>\n/g, '</blockquote><p>')
                    }}
                  />

                  {/* Tags */}
                  <div className="mt-12 pt-8 border-t">
                    <p className="text-sm text-gray-500 mb-3">Tags :</p>
                    <div className="flex flex-wrap gap-2">
                      {article.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-gray-200">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Share Bar */}
                  <div className="lg:hidden mt-8 pt-8 border-t">
                    <p className="text-sm text-gray-500 mb-4">Partager cet article :</p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleShare("twitter")}
                        className="flex-1 py-3 rounded-lg bg-[#1DA1F2] text-white flex items-center justify-center gap-2"
                      >
                        <Twitter className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleShare("linkedin")}
                        className="flex-1 py-3 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center gap-2"
                      >
                        <Linkedin className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleShare("facebook")}
                        className="flex-1 py-3 rounded-lg bg-[#1877F2] text-white flex items-center justify-center gap-2"
                      >
                        <Facebook className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleCopyLink}
                        className="flex-1 py-3 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center gap-2"
                      >
                        {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Author Card */}
              <Card className="mt-8 shadow-lg border-0">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                      {article.author.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1">Écrit par</p>
                      <h3 className="text-xl font-bold text-gray-900">{article.author.name}</h3>
                      <p className="text-primary font-medium mb-2">{article.author.role}</p>
                      <p className="text-gray-600">{article.author.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Comments Section Placeholder */}
              <Card className="mt-8 shadow-lg border-0">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Commentaires ({article.comments})
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Connectez-vous pour laisser un commentaire.
                  </p>
                  <Link href="/auth/signin">
                    <Button variant="outline">
                      Se connecter pour commenter
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              {/* CTA Card */}
              <Card className="bg-gradient-to-br from-primary to-blue-600 text-white border-0 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4">
                    Créez votre CV professionnel
                  </h3>
                  <p className="text-blue-100 mb-6">
                    Utilisez nos templates optimisés ATS pour maximiser vos chances d&apos;être recruté.
                  </p>
                  <Link href="/auth/signup">
                    <Button className="w-full bg-white text-primary hover:bg-blue-50">
                      Commencer gratuitement
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Related Articles */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Articles similaires
                  </h3>
                  <div className="space-y-4">
                    {relatedArticles.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0">
                            <BookOpen className="w-6 h-6 text-gray-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
                              {post.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                              <Badge variant="secondary" className="text-xs">
                                {post.category}
                              </Badge>
                              <span>{post.readTime} min</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Newsletter
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Recevez nos meilleurs conseils carrière chaque semaine.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Votre email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                    <Button className="w-full">
                      S&apos;abonner
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-all z-50"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
        )}

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">CV</span>
                  </div>
                  <span className="font-bold text-2xl">CVLab</span>
                </div>
                <p className="text-gray-400">
                  La plateforme carrière #1 en Afrique de l&apos;Ouest.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-lg">Candidats</h4>
                <ul className="space-y-3 text-gray-400">
                  <li><Link href="/jobs" className="hover:text-white transition-colors">Offres d&apos;emploi</Link></li>
                  <li><Link href="/auth/signup" className="hover:text-white transition-colors">Créer un CV</Link></li>
                  <li><Link href="/blog" className="hover:text-white transition-colors">Conseils carrière</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-lg">Entreprises</h4>
                <ul className="space-y-3 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Publier une offre</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-lg">Légal</h4>
                <ul className="space-y-3 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">CGU</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              &copy; {new Date().getFullYear()} CVLab. Tous droits réservés.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
