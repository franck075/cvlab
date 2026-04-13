"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Target,
  TrendingUp,
  TrendingDown,
  Eye,
  Search,
  Globe,
  BarChart3,
  ArrowRight,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  FileText,
  ExternalLink,
  RefreshCw,
  Download,
  Filter,
  Calendar,
  MousePointer,
  Users,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Données fictives pour les graphiques
const trafficData = [
  { name: "Jan", organic: 1200, direct: 400, social: 200, referral: 150 },
  { name: "Fév", organic: 1800, direct: 520, social: 350, referral: 220 },
  { name: "Mar", organic: 2400, direct: 680, social: 480, referral: 310 },
  { name: "Avr", organic: 2100, direct: 590, social: 420, referral: 280 },
  { name: "Mai", organic: 3200, direct: 780, social: 620, referral: 450 },
  { name: "Juin", organic: 4100, direct: 920, social: 780, referral: 580 },
];

const keywordsData = [
  { keyword: "créer cv gratuit", position: 3, change: 2, volume: 12000, clicks: 847 },
  { keyword: "modèle cv professionnel", position: 5, change: -1, volume: 8500, clicks: 523 },
  { keyword: "cv moderne 2024", position: 8, change: 4, volume: 6200, clicks: 312 },
  { keyword: "conseils cv recruteur", position: 12, change: 0, volume: 4800, clicks: 189 },
  { keyword: "lettre motivation exemple", position: 15, change: 3, volume: 9500, clicks: 156 },
  { keyword: "entretien embauche préparation", position: 18, change: -2, volume: 5600, clicks: 98 },
];

const topPagesData = [
  { page: "10 conseils pour créer un CV", views: 4521, avgTime: "4:32", bounceRate: 32, seoScore: 92 },
  { page: "Optimiser son profil LinkedIn", views: 3847, avgTime: "3:45", bounceRate: 28, seoScore: 95 },
  { page: "Guide entretien d'embauche", views: 2934, avgTime: "5:12", bounceRate: 25, seoScore: 88 },
  { page: "Métiers demandés en 2024", views: 2156, avgTime: "3:18", bounceRate: 38, seoScore: 78 },
  { page: "Lettre motivation parfaite", views: 1823, avgTime: "4:05", bounceRate: 35, seoScore: 85 },
];

const seoIssuesData = [
  { type: "error", count: 3, label: "Pages sans meta description" },
  { type: "error", count: 2, label: "Images sans texte alternatif" },
  { type: "warning", count: 5, label: "Titres SEO trop longs" },
  { type: "warning", count: 4, label: "Contenu dupliqué détecté" },
  { type: "info", count: 8, label: "Liens internes manquants" },
];

const deviceData = [
  { name: "Mobile", value: 58, color: "#3B82F6" },
  { name: "Desktop", value: 35, color: "#10B981" },
  { name: "Tablet", value: 7, color: "#F59E0B" },
];

export default function SEODashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard SEO</h1>
          <p className="mt-1 text-gray-600">
            Analysez les performances SEO de votre blog (style GA4)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-cyan-500 focus:outline-none"
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">90 derniers jours</option>
            <option value="1y">Cette année</option>
          </select>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-cyan-700">Trafic organique</p>
                <p className="mt-1 text-3xl font-bold text-cyan-900">12,847</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>+24.5%</span>
                  <span className="text-cyan-600">vs période précédente</span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-lg bg-cyan-500 flex items-center justify-center">
                <Search className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">Impressions Google</p>
                <p className="mt-1 text-3xl font-bold text-purple-900">156K</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>+18.2%</span>
                  <span className="text-purple-600">vs période précédente</span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center">
                <Eye className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">CTR moyen</p>
                <p className="mt-1 text-3xl font-bold text-green-900">4.8%</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>+0.6%</span>
                  <span className="text-green-600">vs période précédente</span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                <MousePointer className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Position moyenne</p>
                <p className="mt-1 text-3xl font-bold text-orange-900">8.2</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>+2.3</span>
                  <span className="text-orange-600">vs période précédente</span>
                </div>
              </div>
              <div className="h-10 w-10 rounded-lg bg-orange-500 flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Chart & Device Distribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Sources de trafic</h3>
                <p className="text-sm text-gray-500">Répartition par canal d'acquisition</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-cyan-500" />
                  <span className="text-gray-600">Organique</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-purple-500" />
                  <span className="text-gray-600">Direct</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-pink-500" />
                  <span className="text-gray-600">Social</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-orange-500" />
                  <span className="text-gray-600">Referral</span>
                </div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="organic"
                    stroke="#06B6D4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorOrganic)"
                  />
                  <Area
                    type="monotone"
                    dataKey="direct"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDirect)"
                  />
                  <Line type="monotone" dataKey="social" stroke="#EC4899" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="referral" stroke="#F97316" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Device Distribution */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Appareils</h3>
            <p className="text-sm text-gray-500 mb-6">Répartition du trafic</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {deviceData.map((device) => (
                <div key={device.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: device.color }}
                    />
                    <span className="text-sm text-gray-600">{device.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{device.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Keywords & Top Pages */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Keywords */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Mots-clés principaux</h3>
                <p className="text-sm text-gray-500">Positions dans Google Search</p>
              </div>
              <Link href="/admin/blog/seo/keywords">
                <Button variant="outline" size="sm">
                  Voir tout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {keywordsData.map((kw, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium">
                      {kw.position}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{kw.keyword}</p>
                      <p className="text-xs text-gray-500">{kw.volume.toLocaleString()} recherches/mois</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">{kw.clicks} clics</span>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        kw.change > 0
                          ? "text-green-600"
                          : kw.change < 0
                          ? "text-red-600"
                          : "text-gray-400"
                      }`}
                    >
                      {kw.change > 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : kw.change < 0 ? (
                        <TrendingDown className="h-4 w-4" />
                      ) : (
                        <span>-</span>
                      )}
                      {kw.change !== 0 && Math.abs(kw.change)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Pages les plus vues</h3>
                <p className="text-sm text-gray-500">Performance des articles</p>
              </div>
            </div>
            <div className="space-y-3">
              {topPagesData.map((page, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm font-medium text-gray-900 flex-1 pr-4">{page.page}</p>
                    <div
                      className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                        page.seoScore >= 80
                          ? "bg-green-100 text-green-700"
                          : page.seoScore >= 60
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      <Target className="h-3 w-3" />
                      {page.seoScore}%
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      {page.views.toLocaleString()} vues
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {page.avgTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      {page.bounceRate}% rebond
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SEO Issues & Recommendations */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* SEO Issues */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Problèmes SEO détectés</h3>
                <p className="text-sm text-gray-500">À corriger pour améliorer le référencement</p>
              </div>
              <Badge className="bg-red-100 text-red-700">
                {seoIssuesData.filter((i) => i.type === "error").reduce((a, b) => a + b.count, 0)} critiques
              </Badge>
            </div>
            <div className="space-y-3">
              {seoIssuesData.map((issue, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    {issue.type === "error" ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : issue.type === "warning" ? (
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                    )}
                    <span className="text-sm text-gray-700">{issue.label}</span>
                  </div>
                  <Badge
                    className={
                      issue.type === "error"
                        ? "bg-red-100 text-red-700"
                        : issue.type === "warning"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }
                  >
                    {issue.count}
                  </Badge>
                </div>
              ))}
            </div>
            <Link href="/admin/blog/seo/issues">
              <Button variant="outline" className="w-full mt-4">
                Voir tous les problèmes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* SEO Recommendations */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Recommandations IA</h3>
                <p className="text-sm text-gray-500">Suggestions pour améliorer votre SEO</p>
              </div>
              <Zap className="h-5 w-5 text-yellow-500" />
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100">
                    <TrendingUp className="h-4 w-4 text-cyan-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Créez du contenu sur "emploi Abidjan 2024"
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Volume de recherche élevé, faible concurrence
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <Target className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Optimisez "10 conseils CV" pour la position 1
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Ajoutez 500 mots et 2 liens internes
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                    <Globe className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Ajoutez des données structurées FAQ
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Améliorez votre affichage dans les résultats Google
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                    <FileText className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Mettez à jour les articles de plus de 6 mois
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      3 articles nécessitent une mise à jour
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
