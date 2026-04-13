"use client";

import { useState } from "react";
import {
  Shield,
  Search,
  Filter,
  Download,
  RefreshCw,
  User,
  Clock,
  Globe,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Eye,
  X,
} from "lucide-react";
import { Button, Card, Input, Badge } from "@/components/ui";

interface AuditLogEntry {
  id: string;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  userRole: string;
  action: string;
  resource: string | null;
  resourceId: string | null;
  details: Record<string, unknown> | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
}

// Données mockées
const mockLogs: AuditLogEntry[] = [
  {
    id: "1",
    userId: "user1",
    userName: "Jean Dupont",
    userEmail: "jean@example.com",
    userRole: "USER",
    action: "user.login",
    resource: null,
    resourceId: null,
    details: { provider: "credentials" },
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    createdAt: new Date(Date.now() - 300000),
  },
  {
    id: "2",
    userId: "admin1",
    userName: "Admin CVLab",
    userEmail: "admin@cvlab.ci",
    userRole: "ADMIN",
    action: "admin.user.credits_add",
    resource: "user",
    resourceId: "user2",
    details: { amount: 50, newBalance: 100, reason: "Bonus fidélité" },
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    createdAt: new Date(Date.now() - 600000),
  },
  {
    id: "3",
    userId: "user2",
    userName: "Marie Koné",
    userEmail: "marie@example.com",
    userRole: "USER",
    action: "cv.export",
    resource: "cv",
    resourceId: "cv123",
    details: { format: "pdf", templateId: "modern" },
    ipAddress: "41.202.219.45",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)",
    createdAt: new Date(Date.now() - 900000),
  },
  {
    id: "4",
    userId: "admin1",
    userName: "Admin CVLab",
    userEmail: "admin@cvlab.ci",
    userRole: "SUPERADMIN",
    action: "admin.job.approve",
    resource: "job",
    resourceId: "job456",
    details: { title: "Développeur Full Stack", company: "Tech Corp" },
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    createdAt: new Date(Date.now() - 1800000),
  },
  {
    id: "5",
    userId: "user3",
    userName: "Kouassi Ama",
    userEmail: "kouassi@example.com",
    userRole: "USER",
    action: "credits.purchase",
    resource: "transaction",
    resourceId: "txn789",
    details: { amount: 5000, credits: 150, method: "ORANGE_MONEY" },
    ipAddress: "41.202.100.50",
    userAgent: "Mozilla/5.0 (Android 13; Mobile)",
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "6",
    userId: "admin1",
    userName: "Admin CVLab",
    userEmail: "admin@cvlab.ci",
    userRole: "ADMIN",
    action: "admin.settings.update",
    resource: "setting",
    resourceId: "credits.export_cost",
    details: { before: { value: 5 }, after: { value: 3 } },
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: "7",
    userId: null,
    userName: null,
    userEmail: null,
    userRole: "SYSTEM",
    action: "user.password_reset",
    resource: "user",
    resourceId: "user4",
    details: { email: "test@example.com" },
    ipAddress: "41.202.150.75",
    userAgent: "Mozilla/5.0 (Windows NT 10.0)",
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: "8",
    userId: "admin1",
    userName: "Admin CVLab",
    userEmail: "admin@cvlab.ci",
    userRole: "SUPERADMIN",
    action: "admin.user.suspend",
    resource: "user",
    resourceId: "user5",
    details: { reason: "Activité suspecte" },
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    createdAt: new Date(Date.now() - 172800000),
  },
];

const actionLabels: Record<string, string> = {
  "user.login": "Connexion",
  "user.logout": "Déconnexion",
  "user.register": "Inscription",
  "user.password_reset": "Réinit. mot de passe",
  "user.password_change": "Changement mot de passe",
  "admin.user.create": "Création utilisateur",
  "admin.user.update": "Modification utilisateur",
  "admin.user.delete": "Suppression utilisateur",
  "admin.user.suspend": "Suspension utilisateur",
  "admin.user.unsuspend": "Réactivation utilisateur",
  "admin.user.credits_add": "Ajout crédits",
  "admin.user.credits_remove": "Retrait crédits",
  "admin.job.create": "Création offre",
  "admin.job.update": "Modification offre",
  "admin.job.delete": "Suppression offre",
  "admin.job.approve": "Approbation offre",
  "admin.job.reject": "Rejet offre",
  "admin.settings.update": "Modification paramètres",
  "admin.transaction.refund": "Remboursement",
  "cv.create": "Création CV",
  "cv.update": "Modification CV",
  "cv.delete": "Suppression CV",
  "cv.export": "Export CV",
  "analysis.create": "Analyse CV",
  "credits.purchase": "Achat crédits",
  "credits.use": "Utilisation crédits",
};

const actionColors: Record<string, string> = {
  login: "bg-blue-100 text-blue-700",
  logout: "bg-gray-100 text-gray-700",
  create: "bg-green-100 text-green-700",
  update: "bg-yellow-100 text-yellow-700",
  delete: "bg-red-100 text-red-700",
  suspend: "bg-red-100 text-red-700",
  approve: "bg-green-100 text-green-700",
  reject: "bg-red-100 text-red-700",
  export: "bg-purple-100 text-purple-700",
  purchase: "bg-green-100 text-green-700",
  add: "bg-green-100 text-green-700",
  remove: "bg-red-100 text-red-700",
  refund: "bg-orange-100 text-orange-700",
};

const getActionColor = (action: string): string => {
  for (const [key, color] of Object.entries(actionColors)) {
    if (action.includes(key)) return color;
  }
  return "bg-gray-100 text-gray-700";
};

const getSeverityIcon = (action: string) => {
  if (action.includes("delete") || action.includes("suspend") || action.includes("reject")) {
    return <AlertCircle className="h-4 w-4 text-red-500" />;
  }
  if (action.includes("update") || action.includes("refund")) {
    return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
  }
  if (action.includes("create") || action.includes("approve") || action.includes("add")) {
    return <CheckCircle className="h-4 w-4 text-green-500" />;
  }
  return <Info className="h-4 w-4 text-blue-500" />;
};

export default function LogsPage() {
  const [logs, setLogs] = useState(mockLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAction, setSelectedAction] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [expandedLog, setExpandedLog] = useState<string | null>(null);
  const [viewingLog, setViewingLog] = useState<AuditLogEntry | null>(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return "À l'instant";
    if (diff < 3600000) return `Il y a ${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `Il y a ${Math.floor(diff / 3600000)}h`;
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatUserAgent = (ua: string | null) => {
    if (!ua) return "Inconnu";
    if (ua.includes("iPhone")) return "iPhone";
    if (ua.includes("Android")) return "Android";
    if (ua.includes("Macintosh")) return "Mac";
    if (ua.includes("Windows")) return "Windows";
    return "Autre";
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      !searchQuery ||
      log.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userEmail?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress?.includes(searchQuery);

    const matchesAction = !selectedAction || log.action.includes(selectedAction);
    const matchesRole = !selectedRole || log.userRole === selectedRole;

    return matchesSearch && matchesAction && matchesRole;
  });

  const uniqueActions = [...new Set(logs.map((l) => l.action.split(".")[0]))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Logs & Audit</h1>
          <p className="text-gray-500 mt-1">
            Historique des actions et activités sur la plateforme
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Actualiser
          </Button>
        </div>
      </div>

      {/* Filtres */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par utilisateur, email, IP..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Toutes les actions</option>
            {uniqueActions.map((action) => (
              <option key={action} value={action}>
                {action}
              </option>
            ))}
          </select>

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Tous les rôles</option>
            <option value="USER">Utilisateur</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPERADMIN">Super Admin</option>
            <option value="SYSTEM">Système</option>
          </select>

          <Input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
            className="w-40"
          />
          <Input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
            className="w-40"
          />
        </div>
      </Card>

      {/* Stats rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {logs.filter((l) => l.action === "user.login").length}
              </p>
              <p className="text-sm text-gray-500">Connexions aujourd'hui</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-100">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {logs.filter((l) => l.action.includes("create")).length}
              </p>
              <p className="text-sm text-gray-500">Créations</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-100">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {logs.filter((l) => l.action.includes("update")).length}
              </p>
              <p className="text-sm text-gray-500">Modifications</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-100">
              <AlertCircle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {logs.filter((l) => l.action.includes("delete") || l.action.includes("suspend")).length}
              </p>
              <p className="text-sm text-gray-500">Actions critiques</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Liste des logs */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-medium text-gray-600">Date</th>
                <th className="text-left p-4 font-medium text-gray-600">Utilisateur</th>
                <th className="text-left p-4 font-medium text-gray-600">Action</th>
                <th className="text-left p-4 font-medium text-gray-600">Ressource</th>
                <th className="text-left p-4 font-medium text-gray-600">IP</th>
                <th className="text-left p-4 font-medium text-gray-600">Appareil</th>
                <th className="text-left p-4 font-medium text-gray-600"></th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <>
                  <tr
                    key={log.id}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() =>
                      setExpandedLog(expandedLog === log.id ? null : log.id)
                    }
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {formatDate(log.createdAt)}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {log.userName ? (
                            <span className="text-sm font-medium text-gray-600">
                              {log.userName.charAt(0)}
                            </span>
                          ) : (
                            <Shield className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {log.userName || "Système"}
                          </p>
                          <p className="text-xs text-gray-500">{log.userEmail || "-"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(log.action)}
                        <Badge className={getActionColor(log.action)}>
                          {actionLabels[log.action] || log.action}
                        </Badge>
                      </div>
                    </td>
                    <td className="p-4">
                      {log.resource && log.resourceId ? (
                        <span className="text-sm text-gray-600">
                          {log.resource}:{log.resourceId.slice(0, 8)}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {log.ipAddress || "-"}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600">
                        {formatUserAgent(log.userAgent)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewingLog(log);
                          }}
                          className="p-1.5 rounded hover:bg-gray-100"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </button>
                        {expandedLog === log.id ? (
                          <ChevronDown className="h-4 w-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </td>
                  </tr>
                  {expandedLog === log.id && log.details && (
                    <tr className="bg-gray-50">
                      <td colSpan={7} className="p-4">
                        <div className="bg-white rounded-lg p-4 border">
                          <p className="text-sm font-medium text-gray-700 mb-2">
                            Détails de l'action
                          </p>
                          <pre className="text-xs bg-gray-100 p-3 rounded overflow-x-auto">
                            {JSON.stringify(log.details, null, 2)}
                          </pre>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t">
          <p className="text-sm text-gray-500">
            Affichage de {filteredLogs.length} entrées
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

      {/* Modal détails */}
      {viewingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-2xl p-6 m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Détails du log</h3>
              <button
                onClick={() => setViewingLog(null)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">ID</p>
                  <p className="font-mono text-sm">{viewingLog.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="text-sm">
                    {viewingLog.createdAt.toLocaleString("fr-FR")}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Utilisateur</p>
                  <p className="text-sm font-medium">
                    {viewingLog.userName || "Système"}
                  </p>
                  <p className="text-xs text-gray-400">{viewingLog.userEmail}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rôle</p>
                  <Badge>{viewingLog.userRole}</Badge>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500">Action</p>
                <Badge className={getActionColor(viewingLog.action)}>
                  {actionLabels[viewingLog.action] || viewingLog.action}
                </Badge>
              </div>

              {viewingLog.resource && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Ressource</p>
                    <p className="text-sm">{viewingLog.resource}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">ID Ressource</p>
                    <p className="font-mono text-sm">{viewingLog.resourceId}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Adresse IP</p>
                  <p className="font-mono text-sm">{viewingLog.ipAddress || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">User Agent</p>
                  <p className="text-xs truncate">{viewingLog.userAgent || "-"}</p>
                </div>
              </div>

              {viewingLog.details && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">Détails</p>
                  <pre className="text-xs bg-gray-100 p-3 rounded overflow-x-auto">
                    {JSON.stringify(viewingLog.details, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6 pt-4 border-t">
              <Button variant="outline" onClick={() => setViewingLog(null)}>
                Fermer
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
