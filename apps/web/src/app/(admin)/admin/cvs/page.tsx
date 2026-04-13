"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Download,
  TrendingUp,
  Users,
  Star,
  BarChart3,
  Grid3X3,
  List,
  ChevronRight,
  Check,
  X,
  AlertTriangle,
  Crown,
} from "lucide-react";
import { Button, Card, Input, Badge } from "@/components/ui";

// Types
interface CVTemplate {
  id: string;
  name: string;
  slug: string;
  description: string;
  thumbnail: string;
  category: string;
  isActive: boolean;
  isPremium: boolean;
  sortOrder: number;
  usageCount: number;
  exportCount: number;
  avgAtsScore: number;
  lastUsedAt: Date | null;
  createdAt: Date;
}

interface BuiltCV {
  id: string;
  title: string;
  userName: string;
  userEmail: string;
  templateName: string;
  atsScore: number | null;
  exportCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Données mockées
const mockTemplates: CVTemplate[] = [
  {
    id: "1",
    name: "Modern Pro",
    slug: "modern-pro",
    description: "Design moderne et professionnel",
    thumbnail: "/templates/modern-pro.png",
    category: "MODERN",
    isActive: true,
    isPremium: true,
    sortOrder: 1,
    usageCount: 1250,
    exportCount: 890,
    avgAtsScore: 85,
    lastUsedAt: new Date(),
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "Classic Executive",
    slug: "classic-executive",
    description: "Style classique pour cadres",
    thumbnail: "/templates/classic-executive.png",
    category: "EXECUTIVE",
    isActive: true,
    isPremium: true,
    sortOrder: 2,
    usageCount: 980,
    exportCount: 720,
    avgAtsScore: 92,
    lastUsedAt: new Date(Date.now() - 3600000),
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "3",
    name: "Minimal Clean",
    slug: "minimal-clean",
    description: "Minimaliste et épuré",
    thumbnail: "/templates/minimal-clean.png",
    category: "MINIMAL",
    isActive: true,
    isPremium: false,
    sortOrder: 3,
    usageCount: 2100,
    exportCount: 1500,
    avgAtsScore: 88,
    lastUsedAt: new Date(Date.now() - 7200000),
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "4",
    name: "Creative Design",
    slug: "creative-design",
    description: "Pour les créatifs",
    thumbnail: "/templates/creative-design.png",
    category: "CREATIVE",
    isActive: true,
    isPremium: true,
    sortOrder: 4,
    usageCount: 560,
    exportCount: 340,
    avgAtsScore: 72,
    lastUsedAt: new Date(Date.now() - 86400000),
    createdAt: new Date("2024-02-15"),
  },
  {
    id: "5",
    name: "ATS Optimized",
    slug: "ats-optimized",
    description: "Optimisé pour les systèmes ATS",
    thumbnail: "/templates/ats-optimized.png",
    category: "ATS_FRIENDLY",
    isActive: true,
    isPremium: false,
    sortOrder: 5,
    usageCount: 3200,
    exportCount: 2800,
    avgAtsScore: 98,
    lastUsedAt: new Date(),
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "6",
    name: "Professional Standard",
    slug: "professional-standard",
    description: "Standard professionnel",
    thumbnail: "/templates/professional-standard.png",
    category: "PROFESSIONAL",
    isActive: false,
    isPremium: false,
    sortOrder: 6,
    usageCount: 450,
    exportCount: 280,
    avgAtsScore: 82,
    lastUsedAt: new Date(Date.now() - 604800000),
    createdAt: new Date("2024-01-20"),
  },
];

const mockCVs: BuiltCV[] = [
  {
    id: "cv1",
    title: "CV Développeur Full Stack",
    userName: "Jean Dupont",
    userEmail: "jean@example.com",
    templateName: "Modern Pro",
    atsScore: 85,
    exportCount: 3,
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(),
  },
  {
    id: "cv2",
    title: "CV Marketing Manager",
    userName: "Marie Koné",
    userEmail: "marie@example.com",
    templateName: "Classic Executive",
    atsScore: 92,
    exportCount: 2,
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    id: "cv3",
    title: "CV Designer UX/UI",
    userName: "Kouassi Ama",
    userEmail: "kouassi@example.com",
    templateName: "Creative Design",
    atsScore: 68,
    exportCount: 1,
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 86400000),
  },
];

const categoryLabels: Record<string, string> = {
  PROFESSIONAL: "Professionnel",
  CREATIVE: "Créatif",
  MINIMAL: "Minimal",
  MODERN: "Moderne",
  EXECUTIVE: "Exécutif",
  ATS_FRIENDLY: "ATS Friendly",
};

const categoryColors: Record<string, string> = {
  PROFESSIONAL: "bg-blue-100 text-blue-700",
  CREATIVE: "bg-pink-100 text-pink-700",
  MINIMAL: "bg-gray-100 text-gray-700",
  MODERN: "bg-purple-100 text-purple-700",
  EXECUTIVE: "bg-amber-100 text-amber-700",
  ATS_FRIENDLY: "bg-green-100 text-green-700",
};

export default function CVsPage() {
  const [templates, setTemplates] = useState(mockTemplates);
  const [cvs, setCvs] = useState(mockCVs);
  const [activeTab, setActiveTab] = useState<"templates" | "cvs">("templates");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const totalUsage = templates.reduce((sum, t) => sum + t.usageCount, 0);
  const totalExports = templates.reduce((sum, t) => sum + t.exportCount, 0);
  const avgScore = Math.round(
    templates.reduce((sum, t) => sum + t.avgAtsScore, 0) / templates.length
  );

  const filteredTemplates = templates.filter((t) => {
    const matchesSearch =
      !searchQuery || t.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredCVs = cvs.filter(
    (cv) =>
      !searchQuery ||
      cv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cv.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleActive = (id: string) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isActive: !t.isActive } : t))
    );
  };

  const handleTogglePremium = (id: string) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isPremium: !t.isPremium } : t))
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CVs & Templates</h1>
          <p className="text-gray-500 mt-1">
            Gérez les modèles de CV et les CV créés par les utilisateurs
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nouveau template
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{templates.length}</p>
              <p className="text-sm text-gray-500">Templates</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-100">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {totalUsage.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Utilisations</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100">
              <Download className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {totalExports.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">Exports PDF</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-100">
              <TrendingUp className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{avgScore}%</p>
              <p className="text-sm text-gray-500">Score ATS moyen</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("templates")}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "templates"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Templates ({templates.length})
          </button>
          <button
            onClick={() => setActiveTab("cvs")}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "cvs"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            CVs créés ({cvs.length})
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder={
                activeTab === "templates"
                  ? "Rechercher un template..."
                  : "Rechercher un CV..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {activeTab === "templates" && (
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Toutes catégories</option>
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        )}

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded ${
              viewMode === "grid" ? "bg-white shadow-sm" : ""
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded ${
              viewMode === "list" ? "bg-white shadow-sm" : ""
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Contenu */}
      {activeTab === "templates" ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <Card
                key={template.id}
                className={`overflow-hidden ${
                  !template.isActive ? "opacity-60" : ""
                }`}
              >
                <div className="aspect-[3/4] bg-gray-100 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FileText className="h-16 w-16 text-gray-300" />
                  </div>
                  {template.isPremium && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-amber-500 text-white">
                        <Crown className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    </div>
                  )}
                  {!template.isActive && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-gray-500 text-white">Inactif</Badge>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {template.name}
                      </h3>
                      <Badge className={categoryColors[template.category]}>
                        {categoryLabels[template.category]}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    {template.description}
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center mb-4">
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-semibold text-gray-900">
                        {template.usageCount}
                      </p>
                      <p className="text-xs text-gray-500">Utilisations</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-semibold text-gray-900">
                        {template.exportCount}
                      </p>
                      <p className="text-xs text-gray-500">Exports</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-sm font-semibold text-gray-900">
                        {template.avgAtsScore}%
                      </p>
                      <p className="text-xs text-gray-500">ATS</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit2 className="h-4 w-4 mr-1" />
                      Modifier
                    </Button>
                    <button
                      onClick={() => handleToggleActive(template.id)}
                      className={`p-2 rounded ${
                        template.isActive
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {template.isActive ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleTogglePremium(template.id)}
                      className={`p-2 rounded ${
                        template.isPremium
                          ? "bg-amber-100 text-amber-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <Crown className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-4 font-medium text-gray-600">
                    Template
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Catégorie
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Utilisations
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Exports
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Score ATS
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Statut
                  </th>
                  <th className="text-left p-4 font-medium text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTemplates.map((template) => (
                  <tr key={template.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-10 bg-gray-100 rounded flex items-center justify-center">
                          <FileText className="h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {template.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {template.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={categoryColors[template.category]}>
                        {categoryLabels[template.category]}
                      </Badge>
                    </td>
                    <td className="p-4 text-gray-600">
                      {template.usageCount.toLocaleString()}
                    </td>
                    <td className="p-4 text-gray-600">
                      {template.exportCount.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span
                        className={`font-medium ${
                          template.avgAtsScore >= 90
                            ? "text-green-600"
                            : template.avgAtsScore >= 70
                            ? "text-blue-600"
                            : "text-orange-600"
                        }`}
                      >
                        {template.avgAtsScore}%
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {template.isActive ? (
                          <Badge className="bg-green-100 text-green-700">
                            Actif
                          </Badge>
                        ) : (
                          <Badge className="bg-gray-100 text-gray-700">
                            Inactif
                          </Badge>
                        )}
                        {template.isPremium && (
                          <Badge className="bg-amber-100 text-amber-700">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded hover:bg-gray-100">
                          <Eye className="h-4 w-4 text-gray-500" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-gray-100">
                          <Edit2 className="h-4 w-4 text-gray-500" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-gray-100">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )
      ) : (
        <Card>
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-medium text-gray-600">CV</th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Utilisateur
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Template
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Score ATS
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Exports
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Créé le
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCVs.map((cv) => (
                <tr key={cv.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-medium text-gray-900">{cv.title}</p>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {cv.userName}
                      </p>
                      <p className="text-xs text-gray-500">{cv.userEmail}</p>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600">{cv.templateName}</td>
                  <td className="p-4">
                    {cv.atsScore ? (
                      <span
                        className={`font-medium ${
                          cv.atsScore >= 90
                            ? "text-green-600"
                            : cv.atsScore >= 70
                            ? "text-blue-600"
                            : "text-orange-600"
                        }`}
                      >
                        {cv.atsScore}%
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="p-4 text-gray-600">{cv.exportCount}</td>
                  <td className="p-4 text-gray-600">{formatDate(cv.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded hover:bg-gray-100">
                        <Eye className="h-4 w-4 text-gray-500" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-gray-100">
                        <Download className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t">
            <p className="text-sm text-gray-500">
              Affichage de {filteredCVs.length} CV
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                Précédent
              </Button>
              <Button variant="outline" size="sm">
                Suivant
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
