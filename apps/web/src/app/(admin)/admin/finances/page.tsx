"use client";

import { useState } from "react";
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
  Search,
  RefreshCw,
  Eye,
  X,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  Wallet,
  Users,
  Calendar,
  BarChart3,
} from "lucide-react";
import { Button, Card, Input, Badge } from "@/components/ui";

// Types
interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  credits: number;
  status: "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";
  paymentMethod: string;
  packName: string | null;
  gatewayId: string;
  errorMessage: string | null;
  createdAt: Date;
  completedAt: Date | null;
}

// Données mockées
const mockTransactions: Transaction[] = [
  {
    id: "txn1",
    userId: "user1",
    userName: "Jean Dupont",
    userEmail: "jean@example.com",
    amount: 5000,
    currency: "XOF",
    credits: 150,
    status: "SUCCESS",
    paymentMethod: "ORANGE_MONEY",
    packName: "Pro",
    gatewayId: "CP-123456",
    errorMessage: null,
    createdAt: new Date(Date.now() - 3600000),
    completedAt: new Date(Date.now() - 3500000),
  },
  {
    id: "txn2",
    userId: "user2",
    userName: "Marie Koné",
    userEmail: "marie@example.com",
    amount: 2000,
    currency: "XOF",
    credits: 50,
    status: "SUCCESS",
    paymentMethod: "MTN_MONEY",
    packName: "Starter",
    gatewayId: "CP-123457",
    errorMessage: null,
    createdAt: new Date(Date.now() - 7200000),
    completedAt: new Date(Date.now() - 7100000),
  },
  {
    id: "txn3",
    userId: "user3",
    userName: "Kouassi Ama",
    userEmail: "kouassi@example.com",
    amount: 15000,
    currency: "XOF",
    credits: 500,
    status: "PENDING",
    paymentMethod: "WAVE",
    packName: "Enterprise",
    gatewayId: "CP-123458",
    errorMessage: null,
    createdAt: new Date(Date.now() - 1800000),
    completedAt: null,
  },
  {
    id: "txn4",
    userId: "user4",
    userName: "Fatou Diallo",
    userEmail: "fatou@example.com",
    amount: 5000,
    currency: "XOF",
    credits: 150,
    status: "FAILED",
    paymentMethod: "VISA",
    packName: "Pro",
    gatewayId: "CP-123459",
    errorMessage: "Fonds insuffisants",
    createdAt: new Date(Date.now() - 86400000),
    completedAt: null,
  },
  {
    id: "txn5",
    userId: "user5",
    userName: "Moussa Traoré",
    userEmail: "moussa@example.com",
    amount: 2000,
    currency: "XOF",
    credits: 50,
    status: "REFUNDED",
    paymentMethod: "ORANGE_MONEY",
    packName: "Starter",
    gatewayId: "CP-123460",
    errorMessage: null,
    createdAt: new Date(Date.now() - 172800000),
    completedAt: new Date(Date.now() - 172700000),
  },
  {
    id: "txn6",
    userId: "user1",
    userName: "Jean Dupont",
    userEmail: "jean@example.com",
    amount: 2000,
    currency: "XOF",
    credits: 50,
    status: "SUCCESS",
    paymentMethod: "MOOV_MONEY",
    packName: "Starter",
    gatewayId: "CP-123461",
    errorMessage: null,
    createdAt: new Date(Date.now() - 259200000),
    completedAt: new Date(Date.now() - 259100000),
  },
];

const paymentMethodLabels: Record<string, { label: string; icon: string }> = {
  ORANGE_MONEY: { label: "Orange Money", icon: "🟠" },
  MTN_MONEY: { label: "MTN Money", icon: "🟡" },
  MOOV_MONEY: { label: "Moov Money", icon: "🔵" },
  WAVE: { label: "Wave", icon: "🌊" },
  VISA: { label: "Visa", icon: "💳" },
  MASTERCARD: { label: "Mastercard", icon: "💳" },
};

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ElementType }
> = {
  PENDING: { label: "En attente", color: "bg-yellow-100 text-yellow-700", icon: Clock },
  SUCCESS: { label: "Réussi", color: "bg-green-100 text-green-700", icon: CheckCircle },
  FAILED: { label: "Échoué", color: "bg-red-100 text-red-700", icon: XCircle },
  REFUNDED: { label: "Remboursé", color: "bg-purple-100 text-purple-700", icon: RotateCcw },
};

// Données pour le graphique simple
const revenueData = [
  { month: "Jan", revenue: 125000 },
  { month: "Fév", revenue: 180000 },
  { month: "Mar", revenue: 220000 },
  { month: "Avr", revenue: 195000 },
  { month: "Mai", revenue: 280000 },
  { month: "Juin", revenue: 320000 },
];

export default function FinancesPage() {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedMethod, setSelectedMethod] = useState<string>("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(
    null
  );
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  // Calculs des statistiques
  const successTransactions = transactions.filter((t) => t.status === "SUCCESS");
  const totalRevenue = successTransactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCredits = successTransactions.reduce((sum, t) => sum + t.credits, 0);
  const failedCount = transactions.filter((t) => t.status === "FAILED").length;
  const pendingAmount = transactions
    .filter((t) => t.status === "PENDING")
    .reduce((sum, t) => sum + t.amount, 0);

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      !searchQuery ||
      t.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.gatewayId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !selectedStatus || t.status === selectedStatus;
    const matchesMethod = !selectedMethod || t.paymentMethod === selectedMethod;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR").format(amount) + " XOF";
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDateShort = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 3600000) return `Il y a ${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `Il y a ${Math.floor(diff / 3600000)}h`;
    return date.toLocaleDateString("fr-FR");
  };

  // Calculer le pourcentage de chaque méthode de paiement
  const paymentMethodStats = Object.entries(
    successTransactions.reduce((acc, t) => {
      acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>)
  ).map(([method, amount]) => ({
    method,
    amount,
    percentage: Math.round((amount / totalRevenue) * 100),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finances</h1>
          <p className="text-gray-500 mt-1">
            Gérez les transactions et suivez les revenus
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

      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-green-100">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex items-center gap-1 text-green-600 text-sm">
              <ArrowUpRight className="h-4 w-4" />
              +12%
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(totalRevenue)}
          </p>
          <p className="text-sm text-gray-500">Revenus totaux</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-blue-100">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 text-blue-600 text-sm">
              <ArrowUpRight className="h-4 w-4" />
              +8%
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{transactions.length}</p>
          <p className="text-sm text-gray-500">Transactions</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-purple-100">
              <Wallet className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totalCredits.toLocaleString()}
          </p>
          <p className="text-sm text-gray-500">Crédits vendus</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-yellow-100">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(pendingAmount)}
          </p>
          <p className="text-sm text-gray-500">En attente</p>
        </Card>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Évolution des revenus */}
        <Card className="col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Évolution des revenus</h3>
              <p className="text-sm text-gray-500">6 derniers mois</p>
            </div>
            <select className="text-sm border rounded-lg px-3 py-1.5">
              <option>6 derniers mois</option>
              <option>Cette année</option>
              <option>Tout</option>
            </select>
          </div>

          {/* Graphique simplifié */}
          <div className="h-64 flex items-end justify-between gap-4 px-4">
            {revenueData.map((item, idx) => {
              const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));
              const heightPercent = (item.revenue / maxRevenue) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs text-gray-500">{item.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Répartition par méthode de paiement */}
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Méthodes de paiement
          </h3>
          <div className="space-y-4">
            {paymentMethodStats.map((stat) => (
              <div key={stat.method}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>{paymentMethodLabels[stat.method]?.icon}</span>
                    <span className="text-sm font-medium">
                      {paymentMethodLabels[stat.method]?.label}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{stat.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Total</span>
              <span className="font-semibold">{formatCurrency(totalRevenue)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Filtres */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par nom, email ou ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Tous les statuts</option>
            <option value="SUCCESS">Réussi</option>
            <option value="PENDING">En attente</option>
            <option value="FAILED">Échoué</option>
            <option value="REFUNDED">Remboursé</option>
          </select>

          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Toutes les méthodes</option>
            {Object.entries(paymentMethodLabels).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="w-40"
            />
            <span className="text-gray-400">-</span>
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="w-40"
            />
          </div>
        </div>
      </Card>

      {/* Liste des transactions */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-medium text-gray-600">
                  Transaction
                </th>
                <th className="text-left p-4 font-medium text-gray-600">
                  Utilisateur
                </th>
                <th className="text-left p-4 font-medium text-gray-600">Montant</th>
                <th className="text-left p-4 font-medium text-gray-600">Crédits</th>
                <th className="text-left p-4 font-medium text-gray-600">Méthode</th>
                <th className="text-left p-4 font-medium text-gray-600">Statut</th>
                <th className="text-left p-4 font-medium text-gray-600">Date</th>
                <th className="text-left p-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => {
                const StatusIcon = statusConfig[transaction.status].icon;
                return (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div>
                        <p className="font-mono text-sm text-gray-900">
                          {transaction.gatewayId}
                        </p>
                        {transaction.packName && (
                          <p className="text-xs text-gray-500">
                            Pack {transaction.packName}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {transaction.userName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {transaction.userEmail}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-gray-600">{transaction.credits}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span>
                          {paymentMethodLabels[transaction.paymentMethod]?.icon}
                        </span>
                        <span className="text-sm">
                          {paymentMethodLabels[transaction.paymentMethod]?.label}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={statusConfig[transaction.status].color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[transaction.status].label}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {formatDateShort(transaction.createdAt)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedTransaction(transaction)}
                          className="p-1.5 rounded hover:bg-gray-100"
                          title="Voir détails"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </button>
                        {transaction.status === "SUCCESS" && (
                          <button
                            className="p-1.5 rounded hover:bg-gray-100"
                            title="Rembourser"
                          >
                            <RotateCcw className="h-4 w-4 text-gray-500" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t">
          <p className="text-sm text-gray-500">
            Affichage de {filteredTransactions.length} transactions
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

      {/* Modal détails transaction */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="w-full max-w-lg p-6 m-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Détails de la transaction</h3>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Montant</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(selectedTransaction.amount)}
                  </p>
                </div>
                <Badge className={statusConfig[selectedTransaction.status].color}>
                  {statusConfig[selectedTransaction.status].label}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">ID Transaction</p>
                  <p className="font-mono text-sm">{selectedTransaction.gatewayId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pack</p>
                  <p className="font-medium">
                    {selectedTransaction.packName || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Crédits</p>
                  <p className="font-medium">{selectedTransaction.credits}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Méthode</p>
                  <div className="flex items-center gap-2">
                    <span>
                      {
                        paymentMethodLabels[selectedTransaction.paymentMethod]
                          ?.icon
                      }
                    </span>
                    <span>
                      {
                        paymentMethodLabels[selectedTransaction.paymentMethod]
                          ?.label
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 mb-2">Utilisateur</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="font-medium text-gray-600">
                      {selectedTransaction.userName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{selectedTransaction.userName}</p>
                    <p className="text-sm text-gray-500">
                      {selectedTransaction.userEmail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <p className="text-sm text-gray-500">Date de création</p>
                  <p className="text-sm">{formatDate(selectedTransaction.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date de complétion</p>
                  <p className="text-sm">
                    {selectedTransaction.completedAt
                      ? formatDate(selectedTransaction.completedAt)
                      : "-"}
                  </p>
                </div>
              </div>

              {selectedTransaction.errorMessage && (
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700">
                    <strong>Erreur:</strong> {selectedTransaction.errorMessage}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              {selectedTransaction.status === "SUCCESS" && (
                <Button variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Rembourser
                </Button>
              )}
              <Button variant="outline" onClick={() => setSelectedTransaction(null)}>
                Fermer
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
