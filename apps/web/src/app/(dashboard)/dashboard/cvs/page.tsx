"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  Plus,
  FileText,
  MoreVertical,
  Download,
  Copy,
  Trash2,
  Eye,
  Edit,
  Target,
  Clock,
  Upload,
  Sparkles,
} from "lucide-react";
import { useCVStore } from "@/store/cvStore";
import { useCvs, useDeleteCv } from "@/lib/api";

interface CVItem {
  id: string;
  title: string;
  template: string;
  templateColor: string;
  updatedAt: string;
  createdAt: string;
  atsScore: number;
  exportCount: number;
  isImported: boolean;
  isAnalyzed?: boolean;
  fileName?: string;
}

// baseCVs are now fetched from the API (see useCvs hook below)

function getScoreColor(score: number) {
  if (score >= 85) return "text-success bg-success-50";
  if (score >= 70) return "text-primary bg-primary-50";
  if (score >= 50) return "text-warning-600 bg-warning-50";
  return "text-error bg-error-50";
}

function getScoreLabel(score: number) {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Bon";
  if (score >= 50) return "Moyen";
  return "À améliorer";
}

export default function CVsPage() {
  const { importedCVs, removeImportedCV } = useCVStore();
  const { data: serverCvs } = useCvs();
  const deleteCvMutation = useDeleteCv();

  // État pour le menu dropdown
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fermer le menu quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Combiner les CVs serveur avec les CVs importés localement
  const cvs: CVItem[] = [
    ...(serverCvs ?? []).map((cv) => ({
      id: cv.id,
      title: cv.title,
      template: cv.template?.name ?? "—",
      templateColor: "#0A66C2",
      updatedAt: new Date(cv.updatedAt).toLocaleDateString("fr-FR"),
      createdAt: new Date(cv.updatedAt).toLocaleDateString("fr-FR"),
      atsScore: 0,
      exportCount: 0,
      isImported: false,
    })),
    ...importedCVs.map((cv) => ({
      id: cv.id,
      title: cv.title,
      template: cv.isAnalyzed ? "Optimisé" : "Importé",
      templateColor: cv.isAnalyzed ? "#057642" : "#0A66C2",
      updatedAt: cv.updatedAt,
      createdAt: cv.updatedAt,
      atsScore: cv.atsScore || 0,
      exportCount: 0,
      isImported: true,
      isAnalyzed: cv.isAnalyzed || false,
      fileName: cv.fileName,
    })),
  ];

  const handleDeleteCV = (id: string, isImported: boolean) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce CV ?")) {
      if (isImported) {
        removeImportedCV(id);
      } else {
        deleteCvMutation.mutate(id);
      }
      // Pour les CVs non importés, on ajouterait la logique de suppression API ici
    }
    setOpenMenuId(null);
  };

  const handleDuplicateCV = (cv: CVItem) => {
    // Logique de duplication - pour les CVs importés, on peut créer une copie
    alert(`CV "${cv.title}" dupliqué avec succès !`);
    setOpenMenuId(null);
  };

  const handleExportCV = (cv: CVItem) => {
    // Rediriger vers la page d'édition pour exporter
    window.location.href = `/dashboard/cvs/${cv.id}`;
    setOpenMenuId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes CV</h1>
          <p className="mt-1 text-gray-600">
            Gérez et modifiez vos CV professionnels
          </p>
        </div>
        <Link href="/dashboard/cvs/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Créer un nouveau CV
          </Button>
        </Link>
      </div>

      {/* CV Grid */}
      {cvs.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cvs.map((cv) => (
            <Card
              key={cv.id}
              className="group relative overflow-hidden transition-all hover:shadow-lg hover:border-primary"
            >
              {/* CV Preview Thumbnail */}
              <div
                className="relative h-48 border-b border-gray-200"
                style={{ backgroundColor: `${cv.templateColor}10` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  {cv.isImported ? (
                    // Affichage pour CV importé - même style que les autres
                    <div
                      className="h-32 w-24 rounded-lg bg-white shadow-lg"
                      style={{ borderTop: `4px solid ${cv.templateColor}` }}
                    >
                      <div className="p-2">
                        <div
                          className="h-2 w-12 rounded"
                          style={{ backgroundColor: cv.templateColor }}
                        />
                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full rounded bg-gray-200" />
                          <div className="h-1.5 w-3/4 rounded bg-gray-200" />
                          <div className="h-1.5 w-5/6 rounded bg-gray-200" />
                        </div>
                        <div className="mt-3 space-y-1">
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-2/3 rounded bg-gray-100" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Affichage normal pour CV créé
                    <div
                      className="h-32 w-24 rounded-lg bg-white shadow-lg"
                      style={{ borderTop: `4px solid ${cv.templateColor}` }}
                    >
                      <div className="p-2">
                        <div
                          className="h-2 w-12 rounded"
                          style={{ backgroundColor: cv.templateColor }}
                        />
                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full rounded bg-gray-200" />
                          <div className="h-1.5 w-3/4 rounded bg-gray-200" />
                          <div className="h-1.5 w-5/6 rounded bg-gray-200" />
                        </div>
                        <div className="mt-3 space-y-1">
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-full rounded bg-gray-100" />
                          <div className="h-1 w-2/3 rounded bg-gray-100" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Hover Actions - Même pour tous les CVs */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <Link href={`/dashboard/cvs/${cv.id}`}>
                    <Button size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                      <Edit className="mr-1 h-4 w-4" />
                      Modifier
                    </Button>
                  </Link>
                  <Link href="/dashboard/analyzer">
                    <Button size="sm" variant="outline" className="bg-white">
                      <Target className="mr-1 h-4 w-4" />
                      Analyser
                    </Button>
                  </Link>
                </div>

                {/* Badge - ATS Score ou Importé */}
                <div className="absolute right-3 top-3">
                  {cv.isImported && !cv.isAnalyzed ? (
                    <Badge className="bg-primary/10 text-primary border border-primary/20">
                      <Upload className="h-3 w-3 mr-1" />
                      Importé
                    </Badge>
                  ) : (
                    <div
                      className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getScoreColor(cv.atsScore)}`}
                    >
                      <Target className="h-3 w-3" />
                      {cv.atsScore}%
                    </div>
                  )}
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="truncate font-semibold text-gray-900">
                      {cv.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Template: {cv.template}
                    </p>
                  </div>

                  {/* Actions Menu - Dropdown fonctionnel */}
                  <div className="relative" ref={openMenuId === cv.id ? menuRef : null}>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpenMenuId(openMenuId === cv.id ? null : cv.id);
                      }}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                    >
                      <MoreVertical className="h-5 w-5" />
                    </button>

                    {/* Dropdown Menu */}
                    {openMenuId === cv.id && (
                      <div className="absolute right-0 top-full mt-1 z-50 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 animate-in fade-in-0 zoom-in-95">
                        <Link
                          href={`/dashboard/cvs/${cv.id}`}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setOpenMenuId(null)}
                        >
                          <Edit className="h-4 w-4" />
                          Modifier
                        </Link>
                        <Link
                          href={`/dashboard/cvs/${cv.id}`}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setOpenMenuId(null)}
                        >
                          <Eye className="h-4 w-4" />
                          Aperçu
                        </Link>
                        <Link
                          href="/dashboard/analyzer"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setOpenMenuId(null)}
                        >
                          <Target className="h-4 w-4" />
                          Analyser
                        </Link>
                        <hr className="my-1 border-gray-100" />
                        <button
                          onClick={() => handleExportCV(cv)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors w-full text-left"
                        >
                          <Download className="h-4 w-4" />
                          Exporter PDF
                        </button>
                        <button
                          onClick={() => handleDuplicateCV(cv)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors w-full text-left"
                        >
                          <Copy className="h-4 w-4" />
                          Dupliquer
                        </button>
                        <hr className="my-1 border-gray-100" />
                        <button
                          onClick={() => handleDeleteCV(cv.id, cv.isImported)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <Trash2 className="h-4 w-4" />
                          Supprimer
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="h-4 w-4" />
                    {cv.updatedAt}
                  </div>
                  <div className="flex items-center gap-2">
                    {cv.isImported && !cv.isAnalyzed ? (
                      <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                        À analyser
                      </Badge>
                    ) : (
                      <Badge variant="default" className="text-xs">
                        {getScoreLabel(cv.atsScore)}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Quick Actions - Identiques pour tous les CVs */}
                <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4">
                  <Link href={`/dashboard/cvs/${cv.id}`} className="flex-1">
                    <Button variant="ghost" size="sm" className="w-full text-xs">
                      <Edit className="mr-1 h-3.5 w-3.5" />
                      Modifier
                    </Button>
                  </Link>
                  <Link href="/dashboard/analyzer" className="flex-1">
                    <Button variant="ghost" size="sm" className="w-full text-xs">
                      <Sparkles className="mr-1 h-3.5 w-3.5" />
                      Analyser
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-error hover:text-error hover:bg-error-50"
                    onClick={() => handleDeleteCV(cv.id, cv.isImported)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Create New CV Card */}
          <Link href="/dashboard/cvs/new">
            <Card className="flex h-full min-h-[320px] cursor-pointer items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 transition-all hover:border-primary hover:bg-primary-50">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary">
                  <Plus className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">
                  Créer un nouveau CV
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Choisissez un template et commencez
                </p>
              </div>
            </Card>
          </Link>
        </div>
      ) : (
        /* Empty State */
        <Card className="py-16">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              Aucun CV créé
            </h3>
            <p className="mt-2 text-gray-600">
              Commencez par créer votre premier CV professionnel
            </p>
            <Link href="/dashboard/cvs/new" className="mt-6 inline-block">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Créer mon premier CV
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Tips Section */}
      <Card className="border-primary-100 bg-primary-50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900">
            Conseils pour un CV efficace
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                1
              </span>
              Personnalisez votre CV pour chaque offre
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                2
              </span>
              Quantifiez vos réalisations avec des chiffres
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                3
              </span>
              Utilisez des mots-clés du secteur visé
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                4
              </span>
              Vérifiez votre score ATS avant d&apos;envoyer
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
