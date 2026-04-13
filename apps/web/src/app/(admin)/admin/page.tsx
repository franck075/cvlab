"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  FileText,
  Briefcase,
  CreditCard,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Eye,
  Download,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  DollarSign,
  PenTool,
  Zap,
  BarChart3,
  PieChart,
  Calendar,
  RefreshCw,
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
const revenueData = [
  { name: "Jan", revenue: 125000, users: 45 },
  { name: "Fév", revenue: 185000, users: 62 },
  { name: "Mar", revenue: 210000, users: 78 },
  { name: "Avr", revenue: 175000, users: 55 },
  { name: "Mai", revenue: 290000, users: 95 },
  { name: "Juin", revenue: 320000, users: 112 },
  { name: "Juil", revenue: 385000, users: 134 },
];

const cvAnalyticsData = [
  { name: "Lun", created: 24, analyzed: 18, exported: 12 },
  { name: "Mar", created: 32, analyzed: 25, exported: 18 },
  { name: "Mer", created: 28, analyzed: 22, exported: 15 },
  { name: "Jeu", created: 45, analyzed: 38, exported: 28 },
  { name: "Ven", created: 38, analyzed: 30, exported: 22 },
  { name: "Sam", created: 18, analyzed: 14, exported: 8 },
  { name: "Dim", created: 12, analyzed: 8, exported: 5 },
];

const paymentMethodsData = [
  { name: "Orange Money", value: 45, color: "#F97316" },
  { name: "MTN Money", value: 28, color: "#EAB308" },
  { name: "Wave", value: 15, color: "#06B6D4" },
  { name: "Carte Visa", value: 12, color: "#3B82F6" },
];

const templateUsageData = [
  { name: "Moderne", usage: 42 },
  { name: "Classique", usage: 28 },
  { name: "Créatif", usage: 18 },
  { name: "Minimaliste", usage: 12 },
];

// Activité récente
const recentActivity = [
  {
    id: 1,
    type: "payment",
    title: "Nouveau paiement reçu",
    description: "Pack Professionnel - 5,000 XOF",
    user: "Marie Koné",
    time: "Il y a 5 min",
    icon: CreditCard,
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    id: 2,
    type: "user",
    title: "Nouvel utilisateur inscrit",
    description: "Inscription via Google",
    user: "Jean Ouattara",
    time: "Il y a 15 min",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    id: 3,
    type: "cv",
    title: "CV analysé",
    description: "Score ATS: 87%",
    user: "Fatou Diallo",
    time: "Il y a 28 min",
    icon: Target,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    id: 4,
    type: "error",
    title: "Paiement échoué",
    description: "Transaction annulée",
    user: "Kouamé Yao",
    time: "Il y a 45 min",
    icon: XCircle,
    color: "text-red-500",
    bgColor: "bg-red-50",
  },
  {
    id: 5,
    type: "blog",
    title: "Article publié",
    description: "10 conseils pour votre CV",
    user: "Admin",
    time: "Il y a 1h",
    icon: PenTool,
    color: "text-cyan-500",
    bgColor: "bg-cyan-50",
  },
];

// Alertes système
const systemAlerts = [
  {
    id: 1,
    type: "warning",
    title: "3 paiements en attente",
    description: "Vérifier les transactions échouées",
    action: "/admin/finances?status=pending",
  },
  {
    id: 2,
    type: "info",
    title: "Mise à jour API Adzuna",
    description: "Nouvelle version disponible",
    action: "/admin/settings/integrations",
  },
  {
    id: 3,
    type: "error",
    title: "2 erreurs de synchronisation",
    description: "Jobs Educarriere non synchronisés",
    action: "/admin/jobs/sources",
  },
];

// Composant Stat Card
interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  color: "blue" | "green" | "purple" | "orange" | "red" | "yellow" | "cyan" | "pink";
  href?: string;
}

const colorVariants = {
  blue: {
    bg: "bg-blue-50",
    icon: "bg-blue-500",
    text: "text-blue-600",
    border: "border-blue-100",
  },
  green: {
    bg: "bg-green-50",
    icon: "bg-green-500",
    text: "text-green-600",
    border: "border-green-100",
  },
  purple: {
    bg: "bg-purple-50",
    icon: "bg-purple-500",
    text: "text-purple-600",
    border: "border-purple-100",
  },
  orange: {
    bg: "bg-orange-50",
    icon: "bg-orange-500",
    text: "text-orange-600",
    border: "border-orange-100",
  },
  red: {
    bg: "bg-red-50",
    icon: "bg-red-500",
    text: "text-red-600",
    border: "border-red-100",
  },
  yellow: {
    bg: "bg-yellow-50",
    icon: "bg-yellow-500",
    text: "text-yellow-600",
    border: "border-yellow-100",
  },
  cyan: {
    bg: "bg-cyan-50",
    icon: "bg-cyan-500",
    text: "text-cyan-600",
    border: "border-cyan-100",
  },
  pink: {
    bg: "bg-pink-50",
    icon: "bg-pink-500",
    text: "text-pink-600",
    border: "border-pink-100",
  },
};

function StatCard({ title, value, change, changeLabel, icon: Icon, color, href }: StatCardProps) {
  const colors = colorVariants[color];
  const isPositive = change >= 0;

  const content = (
    <Card className={`${colors.bg} border ${colors.border} hover:shadow-md transition-shadow cursor-pointer`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className={`mt-2 text-3xl font-bold ${colors.text}`}>{value}</p>
            <div className="mt-2 flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {isPositive ? "+" : ""}{change}%
              </span>
              <span className="text-sm text-gray-500">{changeLabel}</span>
            </div>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors.icon}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

export default function AdminDashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="mt-1 text-gray-600">
            Bienvenue ! Voici un aperçu de votre plateforme.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="24h">Dernières 24h</option>
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">90 derniers jours</option>
          </select>
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualiser
          </Button>
          <Button size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Alertes système */}
      {systemAlerts.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {systemAlerts.map((alert) => (
            <Link key={alert.id} href={alert.action}>
              <div
                className={`flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-gray-50 ${
                  alert.type === "error"
                    ? "border-red-200 bg-red-50"
                    : alert.type === "warning"
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-blue-200 bg-blue-50"
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    alert.type === "error"
                      ? "bg-red-100"
                      : alert.type === "warning"
                      ? "bg-yellow-100"
                      : "bg-blue-100"
                  }`}
                >
                  <AlertTriangle
                    className={`h-4 w-4 ${
                      alert.type === "error"
                        ? "text-red-600"
                        : alert.type === "warning"
                        ? "text-yellow-600"
                        : "text-blue-600"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{alert.title}</p>
                  <p className="text-xs text-gray-500 truncate">{alert.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Utilisateurs"
          value="2,847"
          change={12.5}
          changeLabel="vs mois dernier"
          icon={Users}
          color="blue"
          href="/admin/users"
        />
        <StatCard
          title="Revenus du mois"
          value="385,000 XOF"
          change={18.2}
          changeLabel="vs mois dernier"
          icon={DollarSign}
          color="green"
          href="/admin/finances"
        />
        <StatCard
          title="CVs créés"
          value="1,234"
          change={8.1}
          changeLabel="vs mois dernier"
          icon={FileText}
          color="purple"
          href="/admin/cvs"
        />
        <StatCard
          title="Offres actives"
          value="456"
          change={-3.2}
          changeLabel="vs mois dernier"
          icon={Briefcase}
          color="orange"
          href="/admin/jobs"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Articles publiés"
          value="48"
          change={15.0}
          changeLabel="ce mois"
          icon={PenTool}
          color="cyan"
          href="/admin/blog"
        />
        <StatCard
          title="Crédits vendus"
          value="12,450"
          change={22.3}
          changeLabel="vs mois dernier"
          icon={Zap}
          color="yellow"
          href="/admin/finances"
        />
        <StatCard
          title="Paiements échoués"
          value="23"
          change={-5.4}
          changeLabel="vs mois dernier"
          icon={XCircle}
          color="red"
          href="/admin/finances?status=failed"
        />
        <StatCard
          title="Taux de conversion"
          value="4.8%"
          change={0.8}
          changeLabel="vs mois dernier"
          icon={Target}
          color="pink"
          href="/admin/analytics"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Revenus & Utilisateurs</h3>
                <p className="text-sm text-gray-500">Évolution sur les 7 derniers mois</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-sm text-gray-600">Revenus</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-blue-500" />
                  <span className="text-sm text-gray-600">Utilisateurs</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                  <YAxis yAxisId="left" stroke="#9CA3AF" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10B981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="users"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorUsers)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods Pie Chart */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Moyens de paiement</h3>
              <p className="text-sm text-gray-500">Répartition ce mois</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={paymentMethodsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {paymentMethodsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {paymentMethodsData.map((method) => (
                <div key={method.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: method.color }}
                  />
                  <span className="text-xs text-gray-600">{method.name}</span>
                  <span className="text-xs font-medium text-gray-900 ml-auto">{method.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CV Analytics & Templates */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* CV Analytics */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Activité CVs</h3>
                <p className="text-sm text-gray-500">Créés, analysés et exportés cette semaine</p>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cvAnalyticsData}>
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
                  <Legend />
                  <Bar dataKey="created" name="Créés" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="analyzed" name="Analysés" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="exported" name="Exportés" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Template Usage */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Templates populaires</h3>
              <p className="text-sm text-gray-500">Utilisation ce mois</p>
            </div>
            <div className="space-y-4">
              {templateUsageData.map((template, index) => (
                <div key={template.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{template.name}</span>
                    <span className="text-sm text-gray-500">{template.usage}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100">
                    <div
                      className={`h-2 rounded-full ${
                        index === 0
                          ? "bg-purple-500"
                          : index === 1
                          ? "bg-blue-500"
                          : index === 2
                          ? "bg-cyan-500"
                          : "bg-gray-400"
                      }`}
                      style={{ width: `${template.usage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Link href="/admin/cvs/templates">
              <Button variant="outline" size="sm" className="w-full mt-6">
                Gérer les templates
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Activité récente</h3>
              <Link href="/admin/logs" className="text-sm text-blue-600 hover:text-blue-700">
                Voir tout
              </Link>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 rounded-lg border border-gray-100 p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${activity.bgColor}`}>
                    <activity.icon className={`h-5 w-5 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.description}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs text-gray-400">{activity.user}</span>
                      <span className="text-xs text-gray-300">•</span>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Actions rapides</h3>
            <div className="space-y-3">
              <Link href="/admin/users/new">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-3 h-4 w-4 text-blue-500" />
                  Ajouter un utilisateur
                </Button>
              </Link>
              <Link href="/admin/blog/new">
                <Button variant="outline" className="w-full justify-start">
                  <PenTool className="mr-3 h-4 w-4 text-cyan-500" />
                  Nouvel article
                </Button>
              </Link>
              <Link href="/admin/jobs/new">
                <Button variant="outline" className="w-full justify-start">
                  <Briefcase className="mr-3 h-4 w-4 text-orange-500" />
                  Ajouter une offre
                </Button>
              </Link>
              <Link href="/admin/cvs/templates/new">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-3 h-4 w-4 text-purple-500" />
                  Nouveau template CV
                </Button>
              </Link>
              <Link href="/admin/finances/export">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="mr-3 h-4 w-4 text-green-500" />
                  Exporter les finances
                </Button>
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <h4 className="text-sm font-medium text-gray-900 mb-3">État du système</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-sm text-gray-600">API Adzuna</span>
                  </div>
                  <span className="text-xs text-green-600">Opérationnel</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-sm text-gray-600">CinetPay</span>
                  </div>
                  <span className="text-xs text-green-600">Opérationnel</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-yellow-500" />
                    <span className="text-sm text-gray-600">Scraper Jobs</span>
                  </div>
                  <span className="text-xs text-yellow-600">Sync en cours</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-sm text-gray-600">Base de données</span>
                  </div>
                  <span className="text-xs text-green-600">Opérationnel</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
