"use client";

import { useState } from "react";
import {
  Settings,
  Globe,
  CreditCard,
  Link2,
  Search as SearchIcon,
  Mail,
  Shield,
  Bell,
  Save,
  RotateCcw,
  Check,
  AlertCircle,
} from "lucide-react";
import { Button, Card, Input, Label, Badge } from "@/components/ui";

// Types pour les paramètres
interface SettingItem {
  key: string;
  label: string;
  value: string | number | boolean;
  type: "text" | "number" | "boolean" | "textarea" | "password";
  description?: string;
}

interface SettingsCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  settings: SettingItem[];
}

// Configuration des paramètres
const settingsCategories: SettingsCategory[] = [
  {
    id: "general",
    name: "Général",
    icon: Globe,
    color: "text-blue-500",
    settings: [
      { key: "site.name", label: "Nom du site", value: "CVLab", type: "text" },
      {
        key: "site.description",
        label: "Description du site",
        value: "Créez des CV professionnels avec l'IA",
        type: "textarea",
      },
      {
        key: "site.contact_email",
        label: "Email de contact",
        value: "contact@cvlab.ci",
        type: "text",
      },
      {
        key: "site.support_email",
        label: "Email support",
        value: "support@cvlab.ci",
        type: "text",
      },
      {
        key: "site.phone",
        label: "Téléphone",
        value: "+225 07 00 00 00 00",
        type: "text",
      },
      {
        key: "site.address",
        label: "Adresse",
        value: "Abidjan, Côte d'Ivoire",
        type: "text",
      },
      {
        key: "site.maintenance_mode",
        label: "Mode maintenance",
        value: false,
        type: "boolean",
        description: "Affiche une page de maintenance aux visiteurs",
      },
    ],
  },
  {
    id: "pricing",
    name: "Tarification",
    icon: CreditCard,
    color: "text-green-500",
    settings: [
      {
        key: "credits.export_cost",
        label: "Coût export PDF",
        value: 5,
        type: "number",
        description: "Crédits pour exporter un CV en PDF",
      },
      {
        key: "credits.analysis_cost",
        label: "Coût analyse CV",
        value: 8,
        type: "number",
        description: "Crédits pour une analyse IA complète",
      },
      {
        key: "credits.cover_letter_cost",
        label: "Coût lettre de motivation",
        value: 5,
        type: "number",
      },
      {
        key: "credits.interview_prep_cost",
        label: "Coût préparation entretien",
        value: 10,
        type: "number",
      },
      {
        key: "credits.ai_improvement_cost",
        label: "Coût amélioration IA",
        value: 3,
        type: "number",
      },
      {
        key: "credits.free_on_signup",
        label: "Crédits gratuits inscription",
        value: 10,
        type: "number",
        description: "Crédits offerts à la création de compte",
      },
    ],
  },
  {
    id: "seo",
    name: "SEO",
    icon: SearchIcon,
    color: "text-purple-500",
    settings: [
      {
        key: "seo.title_suffix",
        label: "Suffixe titre pages",
        value: " | CVLab",
        type: "text",
      },
      {
        key: "seo.default_description",
        label: "Meta description par défaut",
        value:
          "CVLab - Créez des CV professionnels optimisés ATS avec l'intelligence artificielle",
        type: "textarea",
      },
      {
        key: "seo.default_keywords",
        label: "Mots-clés par défaut",
        value: "CV, curriculum vitae, emploi, IA, ATS, Côte d'Ivoire, Afrique",
        type: "textarea",
      },
      {
        key: "seo.google_analytics_id",
        label: "Google Analytics ID",
        value: "",
        type: "text",
      },
      {
        key: "seo.google_tag_manager_id",
        label: "Google Tag Manager ID",
        value: "",
        type: "text",
      },
    ],
  },
  {
    id: "email",
    name: "Email",
    icon: Mail,
    color: "text-cyan-500",
    settings: [
      { key: "email.smtp_host", label: "Serveur SMTP", value: "", type: "text" },
      { key: "email.smtp_port", label: "Port SMTP", value: 587, type: "number" },
      {
        key: "email.smtp_user",
        label: "Utilisateur SMTP",
        value: "",
        type: "text",
      },
      {
        key: "email.smtp_password",
        label: "Mot de passe SMTP",
        value: "",
        type: "password",
      },
      {
        key: "email.from_name",
        label: "Nom expéditeur",
        value: "CVLab",
        type: "text",
      },
      {
        key: "email.from_email",
        label: "Email expéditeur",
        value: "noreply@cvlab.ci",
        type: "text",
      },
    ],
  },
  {
    id: "security",
    name: "Sécurité",
    icon: Shield,
    color: "text-red-500",
    settings: [
      {
        key: "security.max_login_attempts",
        label: "Tentatives connexion max",
        value: 5,
        type: "number",
      },
      {
        key: "security.lockout_duration",
        label: "Durée blocage (minutes)",
        value: 30,
        type: "number",
      },
      {
        key: "security.session_timeout",
        label: "Expiration session (jours)",
        value: 7,
        type: "number",
      },
      {
        key: "security.require_email_verification",
        label: "Vérification email obligatoire",
        value: true,
        type: "boolean",
      },
      {
        key: "security.max_file_size_mb",
        label: "Taille max fichier (MB)",
        value: 5,
        type: "number",
      },
    ],
  },
  {
    id: "notifications",
    name: "Notifications",
    icon: Bell,
    color: "text-orange-500",
    settings: [
      {
        key: "notifications.email_new_user",
        label: "Email nouvel utilisateur",
        value: true,
        type: "boolean",
        description: "Recevoir un email quand un utilisateur s'inscrit",
      },
      {
        key: "notifications.email_new_payment",
        label: "Email nouveau paiement",
        value: true,
        type: "boolean",
      },
      {
        key: "notifications.email_failed_payment",
        label: "Email paiement échoué",
        value: true,
        type: "boolean",
      },
      {
        key: "notifications.low_credits_threshold",
        label: "Seuil crédits bas",
        value: 5,
        type: "number",
        description: "Alerter l'utilisateur quand ses crédits passent sous ce seuil",
      },
    ],
  },
];

export default function SettingsPage() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [settings, setSettings] = useState<Record<string, string | number | boolean>>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  // Initialiser les paramètres avec les valeurs par défaut
  useState(() => {
    const initial: Record<string, string | number | boolean> = {};
    settingsCategories.forEach((cat) => {
      cat.settings.forEach((setting) => {
        initial[setting.key] = setting.value;
      });
    });
    setSettings(initial);
  });

  const handleChange = (key: string, value: string | number | boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
    setSavedMessage(false);
  };

  const handleSave = async () => {
    setSaving(true);
    // Simuler une sauvegarde API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    setHasChanges(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleReset = () => {
    const initial: Record<string, string | number | boolean> = {};
    settingsCategories.forEach((cat) => {
      cat.settings.forEach((setting) => {
        initial[setting.key] = setting.value;
      });
    });
    setSettings(initial);
    setHasChanges(false);
  };

  const activeSettings = settingsCategories.find((c) => c.id === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-gray-500 mt-1">
            Configurez les paramètres globaux de CVLab
          </p>
        </div>
        <div className="flex items-center gap-3">
          {savedMessage && (
            <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-lg">
              <Check className="h-4 w-4" />
              <span className="text-sm font-medium">Paramètres sauvegardés</span>
            </div>
          )}
          {hasChanges && (
            <>
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Réinitialiser
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder"}
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar des catégories */}
        <div className="col-span-12 lg:col-span-3">
          <Card className="p-2">
            <nav className="space-y-1">
              {settingsCategories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      isActive
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${category.color}`} />
                    <span className="font-medium">{category.name}</span>
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Contenu des paramètres */}
        <div className="col-span-12 lg:col-span-9">
          <Card className="p-6">
            {activeSettings && (
              <>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b">
                  <div
                    className={`p-2 rounded-lg ${activeSettings.color
                      .replace("text-", "bg-")
                      .replace("500", "100")}`}
                  >
                    <activeSettings.icon className={`h-5 w-5 ${activeSettings.color}`} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {activeSettings.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Paramètres {activeSettings.name.toLowerCase()}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {activeSettings.settings.map((setting) => (
                    <div key={setting.key} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor={setting.key} className="text-sm font-medium">
                          {setting.label}
                        </Label>
                        {setting.type === "boolean" && (
                          <button
                            onClick={() =>
                              handleChange(
                                setting.key,
                                !settings[setting.key]
                              )
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              settings[setting.key]
                                ? "bg-blue-600"
                                : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings[setting.key]
                                  ? "translate-x-6"
                                  : "translate-x-1"
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {setting.type === "text" && (
                        <Input
                          id={setting.key}
                          value={String(settings[setting.key] || "")}
                          onChange={(e) => handleChange(setting.key, e.target.value)}
                          className="w-full"
                        />
                      )}

                      {setting.type === "password" && (
                        <Input
                          id={setting.key}
                          type="password"
                          value={String(settings[setting.key] || "")}
                          onChange={(e) => handleChange(setting.key, e.target.value)}
                          className="w-full"
                        />
                      )}

                      {setting.type === "number" && (
                        <Input
                          id={setting.key}
                          type="number"
                          value={String(settings[setting.key] || 0)}
                          onChange={(e) =>
                            handleChange(setting.key, parseInt(e.target.value) || 0)
                          }
                          className="w-full max-w-xs"
                        />
                      )}

                      {setting.type === "textarea" && (
                        <textarea
                          id={setting.key}
                          value={String(settings[setting.key] || "")}
                          onChange={(e) => handleChange(setting.key, e.target.value)}
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                      )}

                      {setting.description && (
                        <p className="text-xs text-gray-500">{setting.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
