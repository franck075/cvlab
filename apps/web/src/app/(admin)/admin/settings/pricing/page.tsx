"use client";

import { useState } from "react";
import {
  CreditCard,
  Plus,
  Edit2,
  Trash2,
  Star,
  Check,
  X,
  Save,
  Coins,
} from "lucide-react";
import { Button, Card, Input, Label, Badge } from "@/components/ui";

interface CreditPack {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
  description: string;
  features: string[];
  isActive: boolean;
  isPopular: boolean;
  sortOrder: number;
}

// Données mockées
const initialPacks: CreditPack[] = [
  {
    id: "starter",
    name: "Starter",
    credits: 50,
    price: 2000,
    currency: "XOF",
    description: "Parfait pour commencer",
    features: ["50 crédits", "Export PDF illimité", "Support email"],
    isActive: true,
    isPopular: false,
    sortOrder: 1,
  },
  {
    id: "pro",
    name: "Pro",
    credits: 150,
    price: 5000,
    currency: "XOF",
    description: "Pour les professionnels",
    features: [
      "150 crédits",
      "Analyses IA illimitées",
      "Templates premium",
      "Support prioritaire",
    ],
    isActive: true,
    isPopular: true,
    sortOrder: 2,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    credits: 500,
    price: 15000,
    currency: "XOF",
    description: "Pour les entreprises",
    features: [
      "500 crédits",
      "Tout inclus",
      "API access",
      "Support dédié",
      "Formation incluse",
    ],
    isActive: true,
    isPopular: false,
    sortOrder: 3,
  },
];

const creditCosts = [
  { action: "Export PDF", cost: 5, key: "export_cost" },
  { action: "Analyse CV", cost: 8, key: "analysis_cost" },
  { action: "Lettre de motivation", cost: 5, key: "cover_letter_cost" },
  { action: "Préparation entretien", cost: 10, key: "interview_prep_cost" },
  { action: "Amélioration IA", cost: 3, key: "ai_improvement_cost" },
];

export default function PricingSettingsPage() {
  const [packs, setPacks] = useState<CreditPack[]>(initialPacks);
  const [editingPack, setEditingPack] = useState<CreditPack | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [costs, setCosts] = useState(
    creditCosts.reduce((acc, item) => ({ ...acc, [item.key]: item.cost }), {} as Record<string, number>)
  );

  const handleEditPack = (pack: CreditPack) => {
    setEditingPack({ ...pack });
  };

  const handleSavePack = () => {
    if (editingPack) {
      setPacks((prev) =>
        prev.map((p) => (p.id === editingPack.id ? editingPack : p))
      );
      setEditingPack(null);
    }
  };

  const handleToggleActive = (packId: string) => {
    setPacks((prev) =>
      prev.map((p) => (p.id === packId ? { ...p, isActive: !p.isActive } : p))
    );
  };

  const handleTogglePopular = (packId: string) => {
    setPacks((prev) =>
      prev.map((p) => ({
        ...p,
        isPopular: p.id === packId ? !p.isPopular : false,
      }))
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " XOF";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tarification</h1>
          <p className="text-gray-500 mt-1">
            Gérez les packs de crédits et les coûts des fonctionnalités
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Nouveau pack
        </Button>
      </div>

      {/* Coûts en crédits */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-purple-100">
            <Coins className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Coûts en crédits
            </h2>
            <p className="text-sm text-gray-500">
              Définissez le coût de chaque fonctionnalité
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {creditCosts.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <span className="text-sm font-medium text-gray-700">
                {item.action}
              </span>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={costs[item.key]}
                  onChange={(e) =>
                    setCosts((prev) => ({
                      ...prev,
                      [item.key]: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-20 text-center"
                />
                <span className="text-sm text-gray-500">crédits</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <Button>
            <Save className="h-4 w-4 mr-2" />
            Sauvegarder les coûts
          </Button>
        </div>
      </Card>

      {/* Packs de crédits */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Packs de crédits
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packs.map((pack) => (
            <Card
              key={pack.id}
              className={`p-6 relative ${
                pack.isPopular ? "ring-2 ring-blue-500" : ""
              } ${!pack.isActive ? "opacity-60" : ""}`}
            >
              {pack.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-600 text-white px-3 py-1">
                    <Star className="h-3 w-3 mr-1" />
                    Populaire
                  </Badge>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{pack.name}</h3>
                  <p className="text-sm text-gray-500">{pack.description}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEditPack(pack)}
                    className="p-1.5 rounded hover:bg-gray-100"
                  >
                    <Edit2 className="h-4 w-4 text-gray-500" />
                  </button>
                  <button
                    onClick={() => handleToggleActive(pack.id)}
                    className="p-1.5 rounded hover:bg-gray-100"
                  >
                    {pack.isActive ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <X className="h-4 w-4 text-red-500" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatPrice(pack.price)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {pack.credits} crédits ({(pack.price / pack.credits).toFixed(0)}{" "}
                  XOF/crédit)
                </p>
              </div>

              <ul className="space-y-2 mb-4">
                {pack.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t flex items-center justify-between">
                <button
                  onClick={() => handleTogglePopular(pack.id)}
                  className={`text-sm ${
                    pack.isPopular
                      ? "text-blue-600 font-medium"
                      : "text-gray-500 hover:text-blue-600"
                  }`}
                >
                  {pack.isPopular ? "Retirer populaire" : "Marquer populaire"}
                </button>
                <Badge
                  variant={pack.isActive ? "default" : "secondary"}
                  className={pack.isActive ? "bg-green-100 text-green-700" : ""}
                >
                  {pack.isActive ? "Actif" : "Inactif"}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal d'édition */}
      {editingPack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-md p-6 m-4">
            <h3 className="text-lg font-semibold mb-4">Modifier le pack</h3>

            <div className="space-y-4">
              <div>
                <Label>Nom</Label>
                <Input
                  value={editingPack.name}
                  onChange={(e) =>
                    setEditingPack({ ...editingPack, name: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  value={editingPack.description}
                  onChange={(e) =>
                    setEditingPack({ ...editingPack, description: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Crédits</Label>
                  <Input
                    type="number"
                    value={editingPack.credits}
                    onChange={(e) =>
                      setEditingPack({
                        ...editingPack,
                        credits: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Prix (XOF)</Label>
                  <Input
                    type="number"
                    value={editingPack.price}
                    onChange={(e) =>
                      setEditingPack({
                        ...editingPack,
                        price: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <Label>Fonctionnalités (une par ligne)</Label>
                <textarea
                  value={editingPack.features.join("\n")}
                  onChange={(e) =>
                    setEditingPack({
                      ...editingPack,
                      features: e.target.value.split("\n").filter(Boolean),
                    })
                  }
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setEditingPack(null)}>
                Annuler
              </Button>
              <Button onClick={handleSavePack}>Sauvegarder</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
