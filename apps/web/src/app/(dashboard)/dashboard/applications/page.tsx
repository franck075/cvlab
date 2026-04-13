"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  Clock,
  CheckCircle,
  XCircle,
  Hourglass,
  Mail,
  Phone,
  FileText,
  Plus,
  Filter,
  Search,
  MoreVertical,
  ExternalLink,
} from "lucide-react";

type ApplicationStatus = "sent" | "viewed" | "interview" | "offer" | "rejected" | "pending";

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  companyLogo?: string;
  location: string;
  appliedAt: string;
  status: ApplicationStatus;
  nextStep?: string;
  nextStepDate?: string;
  salary?: string;
  notes?: string;
}

const statusConfig: Record<ApplicationStatus, { label: string; color: string; icon: React.ComponentType<{className?: string}> }> = {
  pending: { label: "En attente", color: "bg-gray-100 text-gray-700", icon: Hourglass },
  sent: { label: "Envoyée", color: "bg-blue-100 text-blue-700", icon: Mail },
  viewed: { label: "CV consulté", color: "bg-purple-100 text-purple-700", icon: FileText },
  interview: { label: "Entretien", color: "bg-amber-100 text-amber-700", icon: Calendar },
  offer: { label: "Offre reçue", color: "bg-green-100 text-green-700", icon: CheckCircle },
  rejected: { label: "Refusée", color: "bg-red-100 text-red-700", icon: XCircle },
};

export default function ApplicationsPage() {
  const [filter, setFilter] = useState<ApplicationStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Données de démonstration
  const applications: Application[] = [
    {
      id: "1",
      jobTitle: "Développeur Full Stack",
      company: "TechCorp Abidjan",
      location: "Abidjan, Côte d'Ivoire",
      appliedAt: "2024-01-15",
      status: "interview",
      nextStep: "Entretien technique",
      nextStepDate: "2024-01-25",
      salary: "800 000 - 1 200 000 XOF",
    },
    {
      id: "2",
      jobTitle: "Chef de Projet Digital",
      company: "Digital Agency CI",
      location: "Abidjan, Côte d'Ivoire",
      appliedAt: "2024-01-12",
      status: "viewed",
      salary: "1 000 000 - 1 500 000 XOF",
    },
    {
      id: "3",
      jobTitle: "Développeur React",
      company: "StartUp Labs",
      location: "Dakar, Sénégal",
      appliedAt: "2024-01-10",
      status: "sent",
    },
    {
      id: "4",
      jobTitle: "Architecte Logiciel",
      company: "Finance Plus",
      location: "Abidjan, Côte d'Ivoire",
      appliedAt: "2024-01-05",
      status: "offer",
      nextStep: "Signature du contrat",
      nextStepDate: "2024-01-30",
      salary: "1 500 000 - 2 000 000 XOF",
    },
    {
      id: "5",
      jobTitle: "Développeur Backend",
      company: "E-Commerce CI",
      location: "Abidjan, Côte d'Ivoire",
      appliedAt: "2024-01-03",
      status: "rejected",
    },
  ];

  const filteredApplications = applications.filter((app) => {
    const matchesFilter = filter === "all" || app.status === filter;
    const matchesSearch =
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "pending" || a.status === "sent").length,
    interview: applications.filter((a) => a.status === "interview").length,
    offer: applications.filter((a) => a.status === "offer").length,
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes candidatures</h1>
          <p className="text-gray-600">
            Suivez l&apos;avancement de vos candidatures
          </p>
        </div>
        <Link href="/dashboard/jobs">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle candidature
          </Button>
        </Link>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            <p className="text-sm text-gray-500">Total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{stats.pending}</p>
            <p className="text-sm text-gray-500">En cours</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">{stats.interview}</p>
            <p className="text-sm text-gray-500">Entretiens</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{stats.offer}</p>
            <p className="text-sm text-gray-500">Offres</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une candidature..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <Button
                variant={filter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("all")}
              >
                Toutes
              </Button>
              {Object.entries(statusConfig).map(([key, config]) => (
                <Button
                  key={key}
                  variant={filter === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(key as ApplicationStatus)}
                >
                  {config.label}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des candidatures */}
      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Aucune candidature trouvée
              </h3>
              <p className="text-gray-500 mb-6">
                {filter === "all"
                  ? "Vous n'avez pas encore postulé à des offres."
                  : "Aucune candidature ne correspond à ce filtre."}
              </p>
              <Link href="/dashboard/jobs">
                <Button>Découvrir les offres</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          filteredApplications.map((application) => {
            const status = statusConfig[application.status];
            const StatusIcon = status.icon;

            return (
              <Card key={application.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Logo entreprise */}
                    <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-7 h-7 text-gray-400" />
                    </div>

                    {/* Infos principales */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">
                            {application.jobTitle}
                          </h3>
                          <p className="text-primary font-medium">
                            {application.company}
                          </p>
                        </div>
                        <Badge className={status.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {status.label}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {application.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Postulé le {formatDate(application.appliedAt)}
                        </span>
                        {application.salary && (
                          <span className="text-green-600 font-medium">
                            {application.salary}
                          </span>
                        )}
                      </div>

                      {/* Prochaine étape */}
                      {application.nextStep && (
                        <div className="mt-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                          <p className="text-sm text-amber-800">
                            <Clock className="w-4 h-4 inline mr-1" />
                            <strong>Prochaine étape :</strong> {application.nextStep}
                            {application.nextStepDate && (
                              <span> - {formatDate(application.nextStepDate)}</span>
                            )}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Voir l&apos;offre
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
