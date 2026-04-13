"use client";

import { useState } from "react";
import {
  Link2,
  Check,
  X,
  RefreshCw,
  Eye,
  EyeOff,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Clock,
  Settings,
} from "lucide-react";
import { Button, Card, Input, Label, Badge } from "@/components/ui";

interface Integration {
  id: string;
  name: string;
  type: string;
  description: string;
  icon: string;
  isEnabled: boolean;
  isConnected: boolean;
  status: "active" | "inactive" | "error" | "pending";
  lastSync?: Date;
  apiKey?: string;
  secretKey?: string;
  webhookUrl?: string;
  settings: Record<string, unknown>;
  documentationUrl?: string;
}

const integrations: Integration[] = [
  {
    id: "cinetpay",
    name: "CinetPay",
    type: "payment",
    description: "Passerelle de paiement mobile money et cartes bancaires",
    icon: "💳",
    isEnabled: true,
    isConnected: true,
    status: "active",
    lastSync: new Date(),
    apiKey: "pk_live_xxxxx",
    secretKey: "sk_live_xxxxx",
    webhookUrl: "https://cvlab.ci/api/payment/webhook",
    settings: { mode: "live" },
    documentationUrl: "https://cinetpay.com/documentation",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    type: "ai",
    description: "API d'intelligence artificielle pour l'analyse de CV",
    icon: "🤖",
    isEnabled: true,
    isConnected: true,
    status: "active",
    lastSync: new Date(),
    apiKey: "AIzaSyxxxxxx",
    settings: { model: "gemini-pro" },
    documentationUrl: "https://ai.google.dev/docs",
  },
  {
    id: "adzuna",
    name: "Adzuna",
    type: "jobs",
    description: "Agrégateur d'offres d'emploi internationales",
    icon: "💼",
    isEnabled: true,
    isConnected: true,
    status: "active",
    lastSync: new Date(Date.now() - 3600000),
    apiKey: "app_id_xxxxx",
    secretKey: "app_key_xxxxx",
    settings: { countries: ["ci", "sn", "cm"] },
    documentationUrl: "https://developer.adzuna.com/",
  },
  {
    id: "smtp",
    name: "SMTP Email",
    type: "email",
    description: "Configuration pour l'envoi d'emails transactionnels",
    icon: "📧",
    isEnabled: true,
    isConnected: false,
    status: "inactive",
    settings: {},
  },
  {
    id: "cloudinary",
    name: "Cloudinary",
    type: "storage",
    description: "Stockage et optimisation d'images cloud",
    icon: "☁️",
    isEnabled: false,
    isConnected: false,
    status: "inactive",
    settings: {},
    documentationUrl: "https://cloudinary.com/documentation",
  },
  {
    id: "google_analytics",
    name: "Google Analytics",
    type: "analytics",
    description: "Suivi et analyse du trafic web",
    icon: "📊",
    isEnabled: true,
    isConnected: true,
    status: "active",
    apiKey: "G-XXXXXXXXXX",
    settings: {},
    documentationUrl: "https://analytics.google.com/",
  },
];

export default function IntegrationsPage() {
  const [items, setItems] = useState(integrations);
  const [editingIntegration, setEditingIntegration] = useState<Integration | null>(
    null
  );
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [syncing, setSyncing] = useState<string | null>(null);

  const getStatusBadge = (status: Integration["status"]) => {
    const styles = {
      active: "bg-green-100 text-green-700",
      inactive: "bg-gray-100 text-gray-700",
      error: "bg-red-100 text-red-700",
      pending: "bg-yellow-100 text-yellow-700",
    };

    const labels = {
      active: "Connecté",
      inactive: "Non connecté",
      error: "Erreur",
      pending: "En attente",
    };

    const icons = {
      active: CheckCircle,
      inactive: X,
      error: AlertCircle,
      pending: Clock,
    };

    const Icon = icons[status];

    return (
      <Badge className={styles[status]}>
        <Icon className="h-3 w-3 mr-1" />
        {labels[status]}
      </Badge>
    );
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      payment: "Paiement",
      ai: "Intelligence Artificielle",
      jobs: "Offres d'emploi",
      email: "Email",
      storage: "Stockage",
      analytics: "Analytics",
    };
    return labels[type] || type;
  };

  const handleToggleEnabled = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isEnabled: !item.isEnabled } : item
      )
    );
  };

  const handleSync = async (id: string) => {
    setSyncing(id);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, lastSync: new Date() } : item
      )
    );
    setSyncing(null);
  };

  const toggleSecret = (id: string) => {
    setShowSecrets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const maskSecret = (value: string) => {
    if (value.length <= 8) return "••••••••";
    return value.slice(0, 4) + "••••••••" + value.slice(-4);
  };

  const formatLastSync = (date?: Date) => {
    if (!date) return "Jamais";
    const diff = Date.now() - date.getTime();
    if (diff < 60000) return "À l'instant";
    if (diff < 3600000) return `Il y a ${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `Il y a ${Math.floor(diff / 3600000)}h`;
    return date.toLocaleDateString("fr-FR");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Intégrations</h1>
        <p className="text-gray-500 mt-1">
          Gérez les connexions avec les services externes
        </p>
      </div>

      {/* Liste des intégrations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {items.map((integration) => (
          <Card key={integration.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{integration.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {integration.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {getTypeLabel(integration.type)}
                  </p>
                </div>
              </div>
              {getStatusBadge(integration.status)}
            </div>

            <p className="text-sm text-gray-600 mb-4">{integration.description}</p>

            {/* Clés API */}
            {integration.apiKey && (
              <div className="space-y-3 mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-gray-500">API Key</Label>
                  <button
                    onClick={() => toggleSecret(`${integration.id}-api`)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {showSecrets[`${integration.id}-api`] ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <code className="text-xs bg-gray-100 px-2 py-1 rounded block">
                  {showSecrets[`${integration.id}-api`]
                    ? integration.apiKey
                    : maskSecret(integration.apiKey)}
                </code>

                {integration.secretKey && (
                  <>
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-gray-500">Secret Key</Label>
                      <button
                        onClick={() => toggleSecret(`${integration.id}-secret`)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        {showSecrets[`${integration.id}-secret`] ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded block">
                      {showSecrets[`${integration.id}-secret`]
                        ? integration.secretKey
                        : maskSecret(integration.secretKey)}
                    </code>
                  </>
                )}

                {integration.webhookUrl && (
                  <>
                    <Label className="text-xs text-gray-500">Webhook URL</Label>
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded block break-all">
                      {integration.webhookUrl}
                    </code>
                  </>
                )}
              </div>
            )}

            {/* Last sync */}
            {integration.isConnected && (
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Dernière sync: {formatLastSync(integration.lastSync)}</span>
                <button
                  onClick={() => handleSync(integration.id)}
                  disabled={syncing === integration.id}
                  className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${
                      syncing === integration.id ? "animate-spin" : ""
                    }`}
                  />
                  {syncing === integration.id ? "Sync..." : "Sync"}
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleEnabled(integration.id)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    integration.isEnabled ? "bg-blue-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                      integration.isEnabled ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
                <span className="text-sm text-gray-500">
                  {integration.isEnabled ? "Activé" : "Désactivé"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {integration.documentationUrl && (
                  <a
                    href={integration.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded hover:bg-gray-100"
                  >
                    <ExternalLink className="h-4 w-4 text-gray-500" />
                  </a>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingIntegration(integration)}
                >
                  <Settings className="h-4 w-4 mr-1" />
                  Configurer
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal de configuration */}
      {editingIntegration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-lg p-6 m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{editingIntegration.icon}</span>
              <div>
                <h3 className="text-lg font-semibold">
                  Configurer {editingIntegration.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {editingIntegration.description}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label>API Key</Label>
                <Input
                  value={editingIntegration.apiKey || ""}
                  onChange={(e) =>
                    setEditingIntegration({
                      ...editingIntegration,
                      apiKey: e.target.value,
                    })
                  }
                  placeholder="Entrez votre clé API"
                />
              </div>

              {editingIntegration.type === "payment" && (
                <>
                  <div>
                    <Label>Secret Key</Label>
                    <Input
                      type="password"
                      value={editingIntegration.secretKey || ""}
                      onChange={(e) =>
                        setEditingIntegration({
                          ...editingIntegration,
                          secretKey: e.target.value,
                        })
                      }
                      placeholder="Entrez votre clé secrète"
                    />
                  </div>
                  <div>
                    <Label>Webhook URL</Label>
                    <Input
                      value={editingIntegration.webhookUrl || ""}
                      readOnly
                      className="bg-gray-50"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Configurez cette URL dans votre dashboard CinetPay
                    </p>
                  </div>
                </>
              )}

              {editingIntegration.type === "ai" && (
                <div>
                  <Label>Modèle</Label>
                  <select
                    value={
                      (editingIntegration.settings.model as string) || "gemini-pro"
                    }
                    onChange={(e) =>
                      setEditingIntegration({
                        ...editingIntegration,
                        settings: {
                          ...editingIntegration.settings,
                          model: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  >
                    <option value="gemini-pro">Gemini Pro</option>
                    <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                    <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                  </select>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setEditingIntegration(null)}
              >
                Annuler
              </Button>
              <Button
                onClick={() => {
                  setItems((prev) =>
                    prev.map((item) =>
                      item.id === editingIntegration.id ? editingIntegration : item
                    )
                  );
                  setEditingIntegration(null);
                }}
              >
                Sauvegarder
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
