"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  Coins,
  Check,
  Sparkles,
  Zap,
  Shield,
  Gift,
  CreditCard,
  Smartphone,
  Loader2,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { CREDIT_PACKAGES, formatAmount, CreditPackage } from "@/lib/payment";

// Credit Package Card
function PackageCard({
  pkg,
  isSelected,
  onSelect,
}: {
  pkg: CreditPackage;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Card
      className={`relative cursor-pointer transition-all hover:shadow-lg ${
        isSelected
          ? "border-2 border-primary ring-2 ring-primary/20"
          : "border-gray-200 hover:border-primary/50"
      } ${pkg.isPopular ? "scale-105 shadow-md" : ""}`}
      onClick={onSelect}
    >
      {pkg.isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3">
            <Sparkles className="w-3 h-3 mr-1" />
            Populaire
          </Badge>
        </div>
      )}

      {pkg.savings && (
        <div className="absolute -top-3 right-3">
          <Badge className="bg-green-500 text-white">
            -{pkg.savings}%
          </Badge>
        </div>
      )}

      <CardContent className="p-6">
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-900">{pkg.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{pkg.description}</p>

          <div className="my-4">
            <div className="text-3xl font-bold text-primary">
              {formatAmount(pkg.price, pkg.currency)}
            </div>
            <div className="text-sm text-gray-500">
              {pkg.credits} crédits
            </div>
          </div>

          <ul className="space-y-2 text-left mb-6">
            {pkg.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span className="text-gray-600">{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            className="w-full"
            variant={isSelected ? "default" : "outline"}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Sélectionné
              </>
            ) : (
              "Choisir"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Payment Status Banner
function PaymentStatusBanner({
  status,
  onDismiss,
}: {
  status: "success" | "cancelled" | "error";
  onDismiss: () => void;
}) {
  const config = {
    success: {
      icon: CheckCircle,
      bg: "bg-green-50 border-green-200",
      text: "text-green-800",
      title: "Paiement réussi !",
      message: "Vos crédits ont été ajoutés à votre compte.",
    },
    cancelled: {
      icon: AlertCircle,
      bg: "bg-amber-50 border-amber-200",
      text: "text-amber-800",
      title: "Paiement annulé",
      message: "Votre paiement a été annulé. Aucun montant n'a été débité.",
    },
    error: {
      icon: XCircle,
      bg: "bg-red-50 border-red-200",
      text: "text-red-800",
      title: "Erreur de paiement",
      message: "Une erreur est survenue. Veuillez réessayer.",
    },
  };

  const { icon: Icon, bg, text, title, message } = config[status];

  return (
    <div className={`p-4 rounded-lg border ${bg} mb-6`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${text} mt-0.5`} />
        <div className="flex-1">
          <h4 className={`font-semibold ${text}`}>{title}</h4>
          <p className={`text-sm ${text} opacity-80`}>{message}</p>
        </div>
        <button
          onClick={onDismiss}
          className={`text-sm ${text} hover:underline`}
        >
          Fermer
        </button>
      </div>
    </div>
  );
}

// Credits Content Component (uses useSearchParams)
function CreditsContent() {
  const searchParams = useSearchParams();
  const [selectedPackage, setSelectedPackage] = useState<string>("essential");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<
    "success" | "cancelled" | "error" | null
  >(null);
  const [userCredits, setUserCredits] = useState<number>(5); // Would come from session

  // Check URL for payment status
  useEffect(() => {
    const status = searchParams.get("status");
    const transactionId = searchParams.get("transaction_id");
    const simulation = searchParams.get("simulation");

    if (status === "success") {
      // If it's a simulation, confirm the payment
      if (simulation === "true" && transactionId) {
        confirmSimulationPayment(transactionId);
      } else {
        setPaymentStatus("success");
      }
    } else if (status === "cancelled") {
      setPaymentStatus("cancelled");
    } else if (status === "error") {
      setPaymentStatus("error");
    }
  }, [searchParams]);

  // Confirm simulation payment
  const confirmSimulationPayment = async (transactionId: string) => {
    try {
      const response = await fetch(
        `/api/payment/webhook?transaction_id=${transactionId}&simulation=true`
      );
      if (response.ok) {
        setPaymentStatus("success");
        // Refresh user credits
        // In production, you'd fetch this from the session or API
      }
    } catch (error) {
      console.error("Error confirming simulation payment:", error);
    }
  };

  // Handle payment
  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      const response = await fetch("/api/payment/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId: selectedPackage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur de paiement");
      }

      // Redirect to payment page
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      }
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentStatus("error");
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPkg = CREDIT_PACKAGES.find((p) => p.id === selectedPackage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Acheter des crédits</h1>
          <p className="text-gray-600">
            Utilisez vos crédits pour améliorer vos CV, générer des lettres et plus encore.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg">
          <Coins className="w-5 h-5" />
          <span className="font-semibold">{userCredits} crédits</span>
        </div>
      </div>

      {/* Payment Status Banner */}
      {paymentStatus && (
        <PaymentStatusBanner
          status={paymentStatus}
          onDismiss={() => setPaymentStatus(null)}
        />
      )}

      {/* Credit Packages */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {CREDIT_PACKAGES.map((pkg) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            isSelected={selectedPackage === pkg.id}
            onSelect={() => setSelectedPackage(pkg.id)}
          />
        ))}
      </div>

      {/* Payment Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Résumé de votre commande
              </h3>
              {selectedPkg && (
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-medium">
                      {selectedPkg.name} - {selectedPkg.credits} crédits
                    </p>
                    <p className="text-sm text-gray-500">
                      {selectedPkg.description}
                    </p>
                  </div>
                  <div className="text-xl font-bold text-primary">
                    {formatAmount(selectedPkg.price, selectedPkg.currency)}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                onClick={handlePayment}
                disabled={isProcessing}
                className="min-w-[200px]"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Traitement...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Payer maintenant
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Payment methods */}
          <div className="mt-6 pt-6 border-t">
            <p className="text-sm text-gray-500 mb-3">
              Moyens de paiement acceptés :
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Smartphone className="w-4 h-4" />
                <span>Mobile Money</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-orange-500">🍊</span>
                <span>Orange Money</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-yellow-500">💛</span>
                <span>MTN MoMo</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-blue-500">🌊</span>
                <span>Wave</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CreditCard className="w-4 h-4" />
                <span>Carte bancaire</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Paiement sécurisé</h4>
              <p className="text-sm text-gray-500">
                Transactions cryptées via CinetPay
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Crédits instantanés</h4>
              <p className="text-sm text-gray-500">
                Utilisables immédiatement après paiement
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-start gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Gift className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Bonus fidélité</h4>
              <p className="text-sm text-gray-500">
                Économisez plus avec les gros packs
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credit Usage Guide */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Comment utiliser vos crédits ?
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                2
              </div>
              <span className="text-sm text-gray-600">
                Améliorer un résumé ou une expérience
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                5
              </div>
              <span className="text-sm text-gray-600">
                Générer une lettre de motivation
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                8
              </div>
              <span className="text-sm text-gray-600">
                Analyser un CV complet
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                10
              </div>
              <span className="text-sm text-gray-600">
                Préparer un entretien
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Loading fallback component
function CreditsLoading() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-72 bg-gray-200 rounded animate-pulse mt-2" />
        </div>
        <div className="h-10 w-32 bg-gray-200 rounded animate-pulse" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="h-6 w-24 bg-gray-200 rounded animate-pulse mx-auto" />
                <div className="h-10 w-32 bg-gray-200 rounded animate-pulse mx-auto" />
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                  ))}
                </div>
                <div className="h-10 w-full bg-gray-200 rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Main page component with Suspense boundary
export default function CreditsPage() {
  return (
    <Suspense fallback={<CreditsLoading />}>
      <CreditsContent />
    </Suspense>
  );
}
