"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Search,
  BookOpen,
  TrendingUp,
  Sparkles,
} from "lucide-react";

// Sample blog posts data
const blogPosts = [
  {
    id: "1",
    slug: "rediger-cv-parfait-2024",
    title: "Comment rédiger le CV parfait en 2024",
    excerpt:
      "Découvrez les meilleures pratiques pour créer un CV qui se démarque auprès des recruteurs et des systèmes ATS.",
    author: "Marie Koné",
    authorAvatar: "/avatars/marie.jpg",
    category: "CV & Candidature",
    image: "/blog/cv-parfait.jpg",
    publishedAt: "2024-01-15",
    readTime: 8,
    views: 2450,
  },
  {
    id: "2",
    slug: "entretien-embauche-reussir",
    title: "10 conseils pour réussir votre entretien d'embauche",
    excerpt:
      "Préparez-vous efficacement pour votre prochain entretien avec ces conseils d'experts RH.",
    author: "Amadou Diallo",
    authorAvatar: "/avatars/amadou.jpg",
    category: "Entretien",
    image: "/blog/entretien.jpg",
    publishedAt: "2024-01-10",
    readTime: 6,
    views: 1820,
  },
  {
    id: "3",
    slug: "competences-demandees-afrique",
    title: "Les compétences les plus demandées en Afrique de l'Ouest",
    excerpt:
      "Analyse des tendances du marché de l'emploi et des compétences recherchées par les entreprises.",
    author: "Fatou Sow",
    authorAvatar: "/avatars/fatou.jpg",
    category: "Marché de l'emploi",
    image: "/blog/competences.jpg",
    publishedAt: "2024-01-05",
    readTime: 10,
    views: 3100,
  },
  {
    id: "4",
    slug: "lettre-motivation-efficace",
    title: "Rédiger une lettre de motivation qui fait la différence",
    excerpt:
      "Les secrets d'une lettre de motivation percutante qui capte l'attention des recruteurs.",
    author: "Ibrahim Touré",
    authorAvatar: "/avatars/ibrahim.jpg",
    category: "CV & Candidature",
    image: "/blog/lettre.jpg",
    publishedAt: "2023-12-28",
    readTime: 7,
    views: 1560,
  },
  {
    id: "5",
    slug: "negocier-salaire",
    title: "Comment négocier votre salaire avec succès",
    excerpt:
      "Apprenez les techniques de négociation pour obtenir la rémunération que vous méritez.",
    author: "Aminata Bamba",
    authorAvatar: "/avatars/aminata.jpg",
    category: "Carrière",
    image: "/blog/salaire.jpg",
    publishedAt: "2023-12-20",
    readTime: 9,
    views: 2890,
  },
  {
    id: "6",
    slug: "reconversion-professionnelle",
    title: "Guide complet de la reconversion professionnelle",
    excerpt:
      "Tout ce que vous devez savoir pour réussir votre transition vers un nouveau métier.",
    author: "Moussa Konaté",
    authorAvatar: "/avatars/moussa.jpg",
    category: "Carrière",
    image: "/blog/reconversion.jpg",
    publishedAt: "2023-12-15",
    readTime: 12,
    views: 2100,
  },
];

const categories = [
  { name: "Tous", count: 24 },
  { name: "CV & Candidature", count: 8 },
  { name: "Entretien", count: 5 },
  { name: "Carrière", count: 6 },
  { name: "Marché de l'emploi", count: 3 },
  { name: "Développement personnel", count: 2 },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatViews = (views: number) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return views.toString();
  };

  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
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
                <Button variant="ghost" size="sm">
                  Connexion
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">S&apos;inscrire</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Enhanced Search */}
      <div className="relative bg-gradient-to-br from-primary via-blue-600 to-indigo-700 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-10">
            <Badge className="bg-white/20 text-white border-white/30 mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Conseils d&apos;experts
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Blog CVLab
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Conseils, astuces et actualités pour booster votre carrière en
              Afrique de l&apos;Ouest
            </p>
          </div>

          {/* Enhanced Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-2">
              <div className="flex items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un article, une thématique..."
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-0 focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-400"
                  />
                </div>
                <Button size="lg" className="px-6 rounded-xl">
                  Rechercher
                </Button>
              </div>
            </div>

            {/* Popular searches */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <span className="text-blue-200 text-sm">Populaires:</span>
              {["CV", "Entretien", "Salaire", "LinkedIn"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-sm rounded-full transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories with counts */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.name)}
              className="rounded-full"
            >
              {category.name}
              <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                selectedCategory === category.name
                  ? "bg-white/20"
                  : "bg-gray-100"
              }`}>
                {category.count}
              </span>
            </Button>
          ))}
        </div>

        {/* Featured Post - Premium Design */}
        <Card className="mb-12 overflow-hidden group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg">
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-auto bg-gradient-to-br from-primary/10 via-blue-500/10 to-indigo-500/10 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-600/20 group-hover:scale-105 transition-transform duration-500" />
              <BookOpen className="w-24 h-24 text-primary/30 relative z-10" />
              <Badge className="absolute top-4 left-4 bg-amber-500 text-white border-0">
                <TrendingUp className="w-3 h-3 mr-1" />
                Article vedette
              </Badge>
            </div>
            <CardContent className="p-8 md:p-10 flex flex-col justify-center">
              <Badge variant="secondary" className="w-fit mb-4">
                {featuredPost.category}
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xs font-medium">
                    {featuredPost.author.charAt(0)}
                  </div>
                  <span className="font-medium text-gray-700">{featuredPost.author}</span>
                </div>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {formatDate(featuredPost.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime} min
                </span>
              </div>
              <Link href={`/blog/${featuredPost.slug}`}>
                <Button size="lg" className="group/btn">
                  Lire l&apos;article
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </div>
        </Card>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Articles récents</h2>
          <select className="border rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>Plus récents</option>
            <option>Plus populaires</option>
            <option>Plus anciens</option>
          </select>
        </div>

        {/* Other Posts Grid - Enhanced Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md h-full">
                <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-500/5 group-hover:scale-110 transition-transform duration-500" />
                  <BookOpen className="w-16 h-16 text-gray-300 relative z-10 group-hover:text-primary/30 transition-colors" />
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3" />
                    {formatViews(post.views)} vues
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xs">
                        {post.author.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-gray-400">
                      <Clock className="w-3 h-3" />
                      {post.readTime} min
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-full px-8">
            Charger plus d&apos;articles
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Newsletter Section - Premium Design */}
        <Card className="mt-20 overflow-hidden border-0 shadow-2xl">
          <div className="relative bg-gradient-to-r from-primary via-blue-600 to-indigo-700 p-12 md:p-16">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative text-center text-white">
              <Badge className="bg-white/20 text-white border-white/30 mb-4">
                <Sparkles className="w-3 h-3 mr-1" />
                Newsletter
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Restez informé des dernières tendances
              </h2>
              <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">
                Inscrivez-vous à notre newsletter pour recevoir nos meilleurs
                conseils carrière directement dans votre boîte mail.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="w-full px-6 py-4 rounded-xl text-gray-900 border-0 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
                  />
                </div>
                <Button size="lg" className="bg-white text-primary hover:bg-blue-50 px-8 rounded-xl shadow-lg">
                  S&apos;abonner
                </Button>
              </div>
              <p className="text-blue-200 text-sm mt-4">
                Rejoignez +5,000 professionnels. Désabonnement possible à tout moment.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 mt-12">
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
  );
}
