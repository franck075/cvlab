/**
 * Credit packages for the UI.
 * The canonical packs are in the NestJS API (GET /api/payment/packs).
 * These are enriched with UI-specific fields (features, isPopular, savings).
 */

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
  description: string;
  features: string[];
  isPopular: boolean;
  savings?: number;
}

export const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: "discovery",
    name: "Découverte",
    credits: 20,
    price: 1000,
    currency: "XOF",
    description: "Parfait pour tester nos services",
    features: [
      "20 crédits",
      "2 analyses de CV",
      "1 lettre de motivation",
      "Valable 30 jours",
    ],
    isPopular: false,
  },
  {
    id: "standard",
    name: "Standard",
    credits: 60,
    price: 2500,
    currency: "XOF",
    description: "Pour une recherche d'emploi active",
    features: [
      "60 crédits",
      "7 analyses de CV",
      "5 lettres de motivation",
      "2 préparations entretien",
      "Valable 60 jours",
    ],
    isPopular: true,
    savings: 17,
  },
  {
    id: "pro",
    name: "Pro",
    credits: 150,
    price: 5000,
    currency: "XOF",
    description: "Maximisez vos chances de succès",
    features: [
      "150 crédits",
      "Analyses illimitées",
      "Lettres personnalisées",
      "Préparations entretiens",
      "Support prioritaire",
      "Valable 90 jours",
    ],
    isPopular: false,
    savings: 33,
  },
  {
    id: "premium",
    name: "Premium",
    credits: 400,
    price: 10000,
    currency: "XOF",
    description: "Solution complète",
    features: [
      "400 crédits",
      "Tout inclus",
      "Support dédié",
      "Valable 1 an",
    ],
    isPopular: false,
    savings: 50,
  },
];

export function formatAmount(amount: number, currency: string = "XOF"): string {
  if (currency === "XOF") {
    return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
  }
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(amount);
}

export function getPackageById(id: string): CreditPackage | undefined {
  return CREDIT_PACKAGES.find((pkg) => pkg.id === id);
}
