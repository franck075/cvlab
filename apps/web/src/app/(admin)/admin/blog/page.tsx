"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PenTool,
  Search,
  Plus,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Clock,
  TrendingUp,
  BarChart3,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Tag,
  Globe,
  Target,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  Copy,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";

// Types
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  featuredImage?: string;
  status: "published" | "draft" | "scheduled";
  publishedAt?: string;
  scheduledAt?: string;
  createdAt: string;
  updatedAt: string;
  viewsCount: number;
  seoScore: number;
  readTime: number;
}

// Données fictives
const mockPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 conseils pour créer un CV qui se démarque en 2024",
    slug: "10-conseils-cv-2024",
    excerpt: "Découvrez les meilleures pratiques pour rédiger un CV moderne et efficace qui attirera l'attention des recruteurs.",
    category: "Conseils CV",
    tags: ["CV", "Carrière", "Recrutement"],
    author: "Admin CVLab",
    featuredImage: "/blog/cv-tips.jpg",
    status: "published",
    publishedAt: "2024-01-28",
    createdAt: "2024-01-25",
    updatedAt: "2024-01-28",
    viewsCount: 1547,
    seoScore: 92,
    readTime: 8,
  },
  {
    id: "2",
    title: "Comment réussir son entretien d'embauche : Guide complet",
    slug: "reussir-entretien-embauche-guide",
    excerpt: "Préparez-vous efficacement pour votre prochain entretien avec nos conseils d'experts RH.",
    category: "Entretien",
    tags: ["Entretien", "Emploi", "Préparation"],
    author: "Admin CVLab",
    status: "published",
    publishedAt: "2024-01-20",
    createdAt: "2024-01-18",
    updatedAt: "2024-01-20",
    viewsCount: 982,
    seoScore: 85,
    readTime: 12,
  },
  {
    id: "3",
    title: "Les métiers les plus demandés en Côte d'Ivoire en 2024",
    slug: "metiers-demandes-cote-ivoire-2024",
    excerpt: "Analyse du marché de l'emploi ivoirien et des secteurs qui recrutent le plus cette année.",
    category: "Marché emploi",
    tags: ["Emploi", "Côte d'Ivoire", "Tendances"],
    author: "Admin CVLab",
    status: "draft",
    createdAt: "2024-01-30",
    updatedAt: "2024-01-30",
    viewsCount: 0,
    seoScore: 68,
    readTime: 10,
  },
  {
    id: "4",
    title: "Lettre de motivation : Les erreurs à éviter absolument",
    slug: "lettre-motivation-erreurs-eviter",
    excerpt: "Ne faites plus ces erreurs courantes qui peuvent ruiner vos chances d'obtenir un entretien.",
    category: "Conseils CV",
    tags: ["Lettre motivation", "Candidature", "Erreurs"],
    author: "Admin CVLab",
    status: "scheduled",
    scheduledAt: "2024-02-05",
    createdAt: "2024-01-29",
    updatedAt: "2024-01-29",
    viewsCount: 0,
    seoScore: 78,
    readTime: 6,
  },
  {
    id: "5",
    title: "Optimiser son profil LinkedIn pour les recruteurs",
    slug: "optimiser-profil-linkedin-recruteurs",
    excerpt: "Transformez votre profil LinkedIn en un aimant à opportunités professionnelles.",
    category: "Réseaux sociaux",
    tags: ["LinkedIn", "Personal branding", "Networking"],
    author: "Admin CVLab",
    featuredImage: "/blog/linkedin.jpg",
    status: "published",
    publishedAt: "2024-01-15",
    createdAt: "2024-01-12",
    updatedAt: "2024-01-15",
    viewsCount: 2341,
    seoScore: 95,
    readTime: 7,
  },
];

const categories = [
  "Tous",
  "Conseils CV",
  "Entretien",
  "Marché emploi",
  "Réseaux sociaux",
  "Carrière",
];

// Helpers
function getStatusBadge(status: BlogPost["status"], scheduledAt?: string) {
  switch (status) {
    case "published":
      return (
        <Badge className="bg-green-100 text-green-700 border-green-200">
          <CheckCircle className="mr-1 h-3 w-3" />
          Publié
        </Badge>
      );
    case "draft":
      return (
        <Badge className="bg-gray-100 text-gray-700 border-gray-200">
          <FileText className="mr-1 h-3 w-3" />
          Brouillon
        </Badge>
      );
    case "scheduled":
      return (
        <Badge className="bg-blue-100 text-blue-700 border-blue-200">
          <Clock className="mr-1 h-3 w-3" />
          Planifié {scheduledAt && `(${new Date(scheduledAt).toLocaleDateString("fr-FR")})`}
        </Badge>
      );
  }
}

function getSeoScoreColor(score: number) {
  if (score >= 80) return "text-green-600 bg-green-100";
  if (score >= 60) return "text-yellow-600 bg-yellow-100";
  return "text-red-600 bg-red-100";
}

function getSeoScoreLabel(score: number) {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Moyen";
  return "À améliorer";
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Filter posts
  const filteredPosts = mockPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || post.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || post.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const publishedCount = mockPosts.filter((p) => p.status === "published").length;
  const draftCount = mockPosts.filter((p) => p.status === "draft").length;
  const totalViews = mockPosts.reduce((acc, p) => acc + p.viewsCount, 0);
  const avgSeoScore = Math.round(mockPosts.reduce((acc, p) => acc + p.seoScore, 0) / mockPosts.length);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blog & Contenu</h1>
          <p className="mt-1 text-gray-600">
            Gérez vos articles de blog et optimisez leur SEO
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/blog/seo">
            <Button variant="outline" size="sm">
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard SEO
            </Button>
          </Link>
          <Link href="/admin/blog/new">
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nouvel article
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-cyan-50 border-cyan-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-600 font-medium">Articles publiés</p>
                <p className="text-2xl font-bold text-cyan-700">{publishedCount}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-cyan-500 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Brouillons</p>
                <p className="text-2xl font-bold text-gray-700">{draftCount}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-gray-500 flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Vues totales</p>
                <p className="text-2xl font-bold text-purple-700">{totalViews.toLocaleString()}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center">
                <Eye className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Score SEO moyen</p>
                <p className="text-2xl font-bold text-green-700">{avgSeoScore}%</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-cyan-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="published">Publiés</option>
              <option value="draft">Brouillons</option>
              <option value="scheduled">Planifiés</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Articles Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Featured Image */}
            <div className="relative h-40 bg-gradient-to-br from-cyan-400 to-blue-500">
              {post.featuredImage ? (
                <div className="absolute inset-0 bg-gray-200" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <PenTool className="h-12 w-12 text-white/50" />
                </div>
              )}
              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                {getStatusBadge(post.status, post.scheduledAt)}
              </div>
              {/* SEO Score */}
              <div className="absolute top-3 right-3">
                <div
                  className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${getSeoScoreColor(
                    post.seoScore
                  )}`}
                >
                  <Target className="h-3 w-3" />
                  SEO {post.seoScore}%
                </div>
              </div>
              {/* Hover Actions */}
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 hover:opacity-100 transition-opacity">
                <Link href={`/admin/blog/${post.id}`}>
                  <Button size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                    <Edit className="mr-1 h-4 w-4" />
                    Modifier
                  </Button>
                </Link>
                <Link href={`/blog/${post.slug}`} target="_blank">
                  <Button size="sm" variant="outline" className="bg-white">
                    <ExternalLink className="mr-1 h-4 w-4" />
                    Voir
                  </Button>
                </Link>
              </div>
            </div>

            <CardContent className="p-4">
              {/* Category & Read Time */}
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs">
                  {post.category}
                </Badge>
                <span className="text-xs text-gray-500">
                  <Clock className="inline h-3 w-3 mr-1" />
                  {post.readTime} min
                </span>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                  >
                    <Tag className="h-2.5 w-2.5 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {post.viewsCount.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("fr-FR")
                      : new Date(post.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </div>

                {/* Actions Menu */}
                <div className="relative">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === post.id ? null : post.id)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                  {openMenuId === post.id && (
                    <div className="absolute right-0 bottom-full mb-1 z-10 w-40 rounded-lg bg-white shadow-lg border border-gray-200 py-1">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <Edit className="h-4 w-4" />
                        Modifier
                      </Link>
                      <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Copy className="h-4 w-4" />
                        Dupliquer
                      </button>
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Voir en ligne
                      </Link>
                      <hr className="my-1" />
                      <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                        <Trash2 className="h-4 w-4" />
                        Supprimer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* New Article Card */}
        <Link href="/admin/blog/new">
          <Card className="flex h-full min-h-[320px] cursor-pointer items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 transition-all hover:border-cyan-500 hover:bg-cyan-50">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100 text-cyan-600">
                <Plus className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">
                Nouvel article
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Créez un nouvel article de blog
              </p>
            </div>
          </Card>
        </Link>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Affichage de {filteredPosts.length} article(s)
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="bg-cyan-50 text-cyan-600 border-cyan-200">
            1
          </Button>
          <Button variant="outline" size="sm">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
