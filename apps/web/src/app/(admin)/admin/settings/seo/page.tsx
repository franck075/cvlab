"use client";

import { useState } from "react";
import {
  Search,
  Globe,
  FileText,
  Code,
  Eye,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";
import { Button, Card, Input, Label, Badge } from "@/components/ui";

interface SEOPage {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  noIndex?: boolean;
}

const defaultPages: SEOPage[] = [
  {
    path: "/",
    title: "CVLab - Créez des CV professionnels avec l'IA",
    description:
      "CVLab vous aide à créer des CV professionnels optimisés ATS grâce à l'intelligence artificielle. Augmentez vos chances de décrocher l'emploi de vos rêves.",
    keywords: "CV, curriculum vitae, emploi, IA, ATS, Côte d'Ivoire",
    ogImage: "/og-home.png",
  },
  {
    path: "/templates",
    title: "Modèles de CV Professionnels | CVLab",
    description:
      "Découvrez nos modèles de CV professionnels et modernes. Templates gratuits et premium pour tous les secteurs d'activité.",
    keywords: "modèles CV, templates CV, CV professionnel, CV gratuit",
  },
  {
    path: "/jobs",
    title: "Offres d'Emploi en Côte d'Ivoire | CVLab",
    description:
      "Trouvez les meilleures offres d'emploi en Côte d'Ivoire. Matching intelligent avec votre profil et alertes personnalisées.",
    keywords: "emploi, offres d'emploi, recrutement, Côte d'Ivoire, Abidjan",
  },
  {
    path: "/blog",
    title: "Conseils Carrière et Emploi | Blog CVLab",
    description:
      "Conseils d'experts pour réussir votre recherche d'emploi, optimiser votre CV et préparer vos entretiens.",
    keywords: "conseils emploi, carrière, entretien, CV tips",
  },
];

export default function SEOSettingsPage() {
  const [globalSettings, setGlobalSettings] = useState({
    titleSuffix: " | CVLab",
    defaultDescription:
      "CVLab - Créez des CV professionnels optimisés ATS avec l'intelligence artificielle",
    defaultKeywords: "CV, curriculum vitae, emploi, IA, ATS, Côte d'Ivoire, Afrique",
    googleAnalyticsId: "",
    googleTagManagerId: "",
    facebookPixelId: "",
    robotsTxt: `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard/

Sitemap: https://cvlab.ci/sitemap.xml`,
  });

  const [pages, setPages] = useState(defaultPages);
  const [selectedPage, setSelectedPage] = useState<SEOPage | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  const handleGlobalChange = (key: string, value: string) => {
    setGlobalSettings((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handlePageChange = (path: string, field: keyof SEOPage, value: string | boolean) => {
    setPages((prev) =>
      prev.map((page) =>
        page.path === path ? { ...page, [field]: value } : page
      )
    );
    setHasChanges(true);
  };

  const handleSave = async () => {
    // Sauvegarder les paramètres
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setHasChanges(false);
  };

  const getSEOScore = (page: SEOPage): { score: number; status: string; color: string } => {
    let score = 0;
    if (page.title.length >= 30 && page.title.length <= 60) score += 30;
    else if (page.title.length > 0) score += 15;

    if (page.description.length >= 120 && page.description.length <= 160) score += 30;
    else if (page.description.length > 0) score += 15;

    if (page.keywords.split(",").length >= 3) score += 20;
    else if (page.keywords.length > 0) score += 10;

    if (page.ogImage) score += 20;

    if (score >= 80) return { score, status: "Excellent", color: "text-green-600" };
    if (score >= 60) return { score, status: "Bon", color: "text-blue-600" };
    if (score >= 40) return { score, status: "Moyen", color: "text-yellow-600" };
    return { score, status: "Faible", color: "text-red-600" };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">SEO Global</h1>
          <p className="text-gray-500 mt-1">
            Optimisez le référencement de votre site
          </p>
        </div>
        {hasChanges && (
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setHasChanges(false)}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Annuler
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Paramètres globaux */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Meta par défaut */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-blue-100">
                <Globe className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Métadonnées par défaut</h2>
                <p className="text-sm text-gray-500">
                  Utilisées quand les pages n'ont pas de meta spécifiques
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Suffixe du titre</Label>
                <Input
                  value={globalSettings.titleSuffix}
                  onChange={(e) => handleGlobalChange("titleSuffix", e.target.value)}
                  placeholder=" | CVLab"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Ajouté à la fin de chaque titre de page
                </p>
              </div>

              <div>
                <Label>Description par défaut</Label>
                <textarea
                  value={globalSettings.defaultDescription}
                  onChange={(e) =>
                    handleGlobalChange("defaultDescription", e.target.value)
                  }
                  rows={2}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <div className="flex justify-between mt-1">
                  <p className="text-xs text-gray-500">
                    {globalSettings.defaultDescription.length}/160 caractères
                  </p>
                  {globalSettings.defaultDescription.length > 160 && (
                    <p className="text-xs text-orange-500">Trop long</p>
                  )}
                </div>
              </div>

              <div>
                <Label>Mots-clés par défaut</Label>
                <Input
                  value={globalSettings.defaultKeywords}
                  onChange={(e) =>
                    handleGlobalChange("defaultKeywords", e.target.value)
                  }
                  placeholder="mot1, mot2, mot3"
                />
              </div>
            </div>
          </Card>

          {/* Analytics */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-100">
                <Code className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Scripts Analytics</h2>
                <p className="text-sm text-gray-500">
                  Intégrez vos outils d'analyse
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Google Analytics ID</Label>
                <Input
                  value={globalSettings.googleAnalyticsId}
                  onChange={(e) =>
                    handleGlobalChange("googleAnalyticsId", e.target.value)
                  }
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
              <div>
                <Label>Google Tag Manager ID</Label>
                <Input
                  value={globalSettings.googleTagManagerId}
                  onChange={(e) =>
                    handleGlobalChange("googleTagManagerId", e.target.value)
                  }
                  placeholder="GTM-XXXXXXX"
                />
              </div>
              <div>
                <Label>Facebook Pixel ID</Label>
                <Input
                  value={globalSettings.facebookPixelId}
                  onChange={(e) =>
                    handleGlobalChange("facebookPixelId", e.target.value)
                  }
                  placeholder="XXXXXXXXXXXXXXX"
                />
              </div>
            </div>
          </Card>

          {/* Robots.txt */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-orange-100">
                <FileText className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Robots.txt</h2>
                <p className="text-sm text-gray-500">
                  Contrôlez l'indexation des moteurs de recherche
                </p>
              </div>
            </div>

            <textarea
              value={globalSettings.robotsTxt}
              onChange={(e) => handleGlobalChange("robotsTxt", e.target.value)}
              rows={8}
              className="w-full font-mono text-sm rounded-lg border border-gray-300 px-3 py-2 bg-gray-50"
            />
          </Card>

          {/* Pages individuelles */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-green-100">
                <Search className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">SEO par page</h2>
                <p className="text-sm text-gray-500">
                  Optimisez chaque page individuellement
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {pages.map((page) => {
                const seoScore = getSEOScore(page);
                return (
                  <div
                    key={page.path}
                    className="p-4 border rounded-lg hover:border-blue-300 cursor-pointer"
                    onClick={() => setSelectedPage(page)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-medium text-gray-900">
                          {page.path}
                        </span>
                        <p className="text-sm text-gray-500 truncate max-w-md">
                          {page.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`text-sm font-medium ${seoScore.color}`}>
                          {seoScore.score}% - {seoScore.status}
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Modifier
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Sidebar avec conseils */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Conseils SEO</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Titre optimal</p>
                  <p className="text-xs text-gray-500">30-60 caractères</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Description efficace</p>
                  <p className="text-xs text-gray-500">120-160 caractères</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Info className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Mots-clés pertinents</p>
                  <p className="text-xs text-gray-500">3-5 mots-clés ciblés</p>
                </div>
              </div>
              <div className="flex gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Image Open Graph</p>
                  <p className="text-xs text-gray-500">1200x630 pixels recommandés</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Score SEO global</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">78%</div>
              <p className="text-sm text-gray-500">Bon score d'optimisation</p>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Métadonnées</span>
                <span className="text-green-600">90%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Contenu</span>
                <span className="text-blue-600">75%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Technique</span>
                <span className="text-yellow-600">68%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Modal d'édition de page */}
      {selectedPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-2xl p-6 m-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              Modifier SEO: {selectedPage.path}
            </h3>

            <div className="space-y-4">
              <div>
                <Label>Titre de la page</Label>
                <Input
                  value={selectedPage.title}
                  onChange={(e) =>
                    handlePageChange(selectedPage.path, "title", e.target.value)
                  }
                />
                <p
                  className={`text-xs mt-1 ${
                    selectedPage.title.length > 60
                      ? "text-orange-500"
                      : "text-gray-500"
                  }`}
                >
                  {selectedPage.title.length}/60 caractères
                </p>
              </div>

              <div>
                <Label>Meta description</Label>
                <textarea
                  value={selectedPage.description}
                  onChange={(e) =>
                    handlePageChange(
                      selectedPage.path,
                      "description",
                      e.target.value
                    )
                  }
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
                <p
                  className={`text-xs mt-1 ${
                    selectedPage.description.length > 160
                      ? "text-orange-500"
                      : "text-gray-500"
                  }`}
                >
                  {selectedPage.description.length}/160 caractères
                </p>
              </div>

              <div>
                <Label>Mots-clés</Label>
                <Input
                  value={selectedPage.keywords}
                  onChange={(e) =>
                    handlePageChange(selectedPage.path, "keywords", e.target.value)
                  }
                  placeholder="mot1, mot2, mot3"
                />
              </div>

              <div>
                <Label>Image Open Graph</Label>
                <Input
                  value={selectedPage.ogImage || ""}
                  onChange={(e) =>
                    handlePageChange(selectedPage.path, "ogImage", e.target.value)
                  }
                  placeholder="/images/og-image.png"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="noIndex"
                  checked={selectedPage.noIndex || false}
                  onChange={(e) =>
                    handlePageChange(selectedPage.path, "noIndex", e.target.checked)
                  }
                  className="rounded border-gray-300"
                />
                <Label htmlFor="noIndex">
                  Ne pas indexer cette page (noindex)
                </Label>
              </div>

              {/* Aperçu Google */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-2">Aperçu Google</p>
                <div className="space-y-1">
                  <p className="text-blue-700 text-lg hover:underline cursor-pointer">
                    {selectedPage.title}
                  </p>
                  <p className="text-green-700 text-sm">
                    https://cvlab.ci{selectedPage.path}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {selectedPage.description.slice(0, 160)}
                    {selectedPage.description.length > 160 && "..."}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <Button variant="outline" onClick={() => setSelectedPage(null)}>
                Annuler
              </Button>
              <Button onClick={() => setSelectedPage(null)}>
                Sauvegarder
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
