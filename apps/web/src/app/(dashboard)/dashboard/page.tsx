"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from "@/components/ui";
import {
  FileText,
  Target,
  Briefcase,
  TrendingUp,
  Plus,
  ArrowRight,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Sparkles,
  Upload,
} from "lucide-react";
import { useCVStore } from "@/store/cvStore";
import { useMe, useCvs, useCredits } from "@/lib/api";

interface CVItem {
  id: string | number;
  title: string;
  template?: string;
  updatedAt: string;
  atsScore?: number;
  isImported?: boolean;
  fileName?: string;
}

export default function DashboardPage() {
  const { importedCVs } = useCVStore();
  const { data: me } = useMe();
  const { data: serverCvs } = useCvs();
  const { data: creditData } = useCredits();

  // Merge server CVs + locally imported CVs
  const importedAsCVItems: CVItem[] = importedCVs.map((cv) => ({
    id: cv.id,
    title: cv.title,
    template: "Importé",
    updatedAt: cv.updatedAt,
    isImported: true,
    fileName: cv.fileName,
  }));

  const serverCVItems: CVItem[] = (serverCvs ?? []).map((cv) => ({
    id: cv.id,
    title: cv.title,
    template: cv.template?.name ?? "—",
    updatedAt: new Date(cv.updatedAt).toLocaleDateString("fr-FR"),
  }));

  const allCVs = [...serverCVItems, ...importedAsCVItems].slice(0, 5);

  const stats = [
    {
      label: "CV créés",
      value: (serverCvs?.length ?? 0) + importedCVs.length,
      icon: FileText,
      color: "text-primary",
      bgColor: "bg-primary-50",
      href: "/dashboard/cvs",
    },
    {
      label: "Score ATS moyen",
      value: "—",
      icon: Target,
      color: "text-success",
      bgColor: "bg-success-50",
      href: "/dashboard/analyzer",
    },
    {
      label: "Crédits",
      value: creditData?.credits ?? 0,
      icon: Briefcase,
      color: "text-warning-600",
      bgColor: "bg-warning-50",
      href: "/dashboard/credits",
    },
    {
      label: "Candidatures",
      value: 0,
      icon: TrendingUp,
      color: "text-info",
      bgColor: "bg-info-50",
      href: "/dashboard/applications",
    },
  ];

  const recentApplications = [
    {
      id: 1,
      company: "TechCorp Africa",
      position: "Développeur Full-Stack",
      status: "viewed",
      appliedAt: "Il y a 2 jours",
    },
    {
      id: 2,
      company: "StartupCI",
      position: "Lead Developer",
      status: "pending",
      appliedAt: "Il y a 5 jours",
    },
    {
      id: 3,
      company: "Digital Solutions",
      position: "Frontend Developer",
      status: "rejected",
      appliedAt: "Il y a 1 semaine",
    },
    {
      id: 4,
      company: "InnovaTech",
      position: "Software Engineer",
      status: "interview",
      appliedAt: "Il y a 2 semaines",
    },
  ];

  const matchedJobs = [
    {
      id: 1,
      title: "Développeur Full-Stack Senior",
      company: "TechCorp Africa",
      location: "Abidjan",
      salary: "800k - 1.2M FCFA",
      matchScore: 92,
      postedAt: "Il y a 1 jour",
    },
    {
      id: 2,
      title: "Lead Developer React",
      company: "StartupCI",
      location: "Abidjan",
      salary: "600k - 900k FCFA",
      matchScore: 88,
      postedAt: "Il y a 2 jours",
    },
    {
      id: 3,
      title: "Software Engineer",
      company: "InnovaTech",
      location: "Remote",
      salary: "500k - 800k FCFA",
      matchScore: 85,
      postedAt: "Il y a 3 jours",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "viewed":
        return (
          <Badge variant="info" className="gap-1">
            <Eye className="h-3 w-3" />
            Vue
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="warning" className="gap-1">
            <Clock className="h-3 w-3" />
            En attente
          </Badge>
        );
      case "interview":
        return (
          <Badge variant="success" className="gap-1">
            <CheckCircle className="h-3 w-3" />
            Entretien
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="error" className="gap-1">
            <XCircle className="h-3 w-3" />
            Refusée
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 70) return "text-primary";
    if (score >= 50) return "text-warning-600";
    return "text-error";
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Bonjour, Jean ! 👋
          </h1>
          <p className="mt-1 text-gray-600">
            Voici un aperçu de votre activité récente
          </p>
        </div>
        <Link href="/dashboard/cvs/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Créer un nouveau CV
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="transition-all hover:shadow-md hover:border-primary">
              <CardContent className="flex items-center gap-4 p-6">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}
                >
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent CVs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Mes CV récents</CardTitle>
            <Link href="/dashboard/cvs">
              <Button variant="ghost" size="sm">
                Voir tout
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {allCVs.map((cv) => (
              <div
                key={cv.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    cv.isImported ? "bg-amber-50 text-amber-600" : "bg-primary-50 text-primary"
                  }`}>
                    {cv.isImported ? <Upload className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900">{cv.title}</h4>
                      {cv.isImported && (
                        <Badge variant="warning" className="text-xs">Importé</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">
                      {cv.isImported ? cv.fileName : `Template: ${cv.template}`} • {cv.updatedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {cv.atsScore ? (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Score ATS</p>
                      <p
                        className={`text-lg font-bold ${getScoreColor(cv.atsScore)}`}
                      >
                        {cv.atsScore}%
                      </p>
                    </div>
                  ) : (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Score ATS</p>
                      <p className="text-sm text-gray-400">Non analysé</p>
                    </div>
                  )}
                  <Link href={cv.isImported ? `/dashboard/analyzer` : `/dashboard/cvs/${cv.id}`}>
                    <Button variant="outline" size="sm">
                      {cv.isImported ? "Analyser" : "Modifier"}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}

            {allCVs.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <FileText className="h-12 w-12 text-gray-300" />
                <p className="mt-4 text-gray-600">
                  Vous n&apos;avez pas encore créé de CV
                </p>
                <Link href="/dashboard/cvs/new" className="mt-4">
                  <Button>Créer mon premier CV</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Candidatures récentes</CardTitle>
            <Link href="/dashboard/applications">
              <Button variant="ghost" size="sm">
                Voir tout
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentApplications.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50"
              >
                <div>
                  <h4 className="font-medium text-gray-900">{app.position}</h4>
                  <p className="text-sm text-gray-500">
                    {app.company} • {app.appliedAt}
                  </p>
                </div>
                {getStatusBadge(app.status)}
              </div>
            ))}

            {recentApplications.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Briefcase className="h-12 w-12 text-gray-300" />
                <p className="mt-4 text-gray-600">
                  Vous n&apos;avez pas encore postulé
                </p>
                <Link href="/dashboard/jobs" className="mt-4">
                  <Button>Parcourir les offres</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Matched Jobs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle>Offres recommandées pour vous</CardTitle>
            <Badge variant="info" className="gap-1">
              <Sparkles className="h-3 w-3" />
              IA
            </Badge>
          </div>
          <Link href="/dashboard/jobs">
            <Button variant="ghost" size="sm">
              Voir toutes les offres
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-xl border border-gray-200 p-4 transition-all hover:border-primary hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{job.title}</h4>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                  <Badge
                    variant={job.matchScore >= 90 ? "success" : "default"}
                    className="text-xs"
                  >
                    {job.matchScore}% match
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    📍 {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    💰 {job.salary}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{job.postedAt}</span>
                  <Link href={`/dashboard/jobs/${job.id}`}>
                    <Button size="sm" variant="outline">
                      Voir l&apos;offre
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <Card className="border-primary-100 bg-primary-50">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                Conseil du jour
              </h3>
              <p className="mt-1 text-sm text-gray-700">
                Votre CV &quot;Développeur Full-Stack&quot; pourrait bénéficier
                d&apos;une meilleure quantification de vos réalisations.
                Analysez-le pour voir les suggestions d&apos;amélioration.
              </p>
            </div>
          </div>
          <Link href="/dashboard/analyzer">
            <Button className="shrink-0">
              <Target className="mr-2 h-4 w-4" />
              Analyser mon CV
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
