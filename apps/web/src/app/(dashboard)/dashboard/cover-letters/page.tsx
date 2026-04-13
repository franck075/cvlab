"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  FileText,
  Plus,
  Search,
  Calendar,
  Building2,
  Download,
  Copy,
  Trash2,
  Edit,
  Eye,
  Sparkles,
  MoreVertical,
  Loader2,
  X,
  Check,
} from "lucide-react";

interface CoverLetter {
  id: string;
  title: string;
  company: string;
  jobTitle: string;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "completed";
  content?: string;
}

export default function CoverLettersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<CoverLetter | null>(null);
  const [editContent, setEditContent] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [generatorData, setGeneratorData] = useState({
    company: "",
    jobTitle: "",
    jobDescription: "",
  });

  // État pour les lettres (avec persistance locale)
  const [coverLetters, setCoverLetters] = useState<CoverLetter[]>([
    {
      id: "1",
      title: "Lettre de motivation - TechCorp",
      company: "TechCorp Abidjan",
      jobTitle: "Développeur Full Stack",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-15",
      status: "completed",
      content: `Madame, Monsieur,

Je me permets de vous adresser ma candidature pour le poste de Développeur Full Stack au sein de TechCorp Abidjan.

Fort d'une expérience de 5 ans dans le développement web, j'ai acquis une solide expertise en React, Node.js et bases de données PostgreSQL. Votre entreprise, reconnue pour son innovation technologique en Côte d'Ivoire, représente pour moi une opportunité exceptionnelle de contribuer à des projets ambitieux.

Au cours de mes précédentes expériences, j'ai notamment :
• Développé des applications web performantes avec React et Node.js
• Optimisé les temps de chargement de 40% grâce à des techniques avancées
• Mis en place des pipelines CI/CD avec GitHub Actions
• Encadré une équipe de 3 développeurs juniors

Ma passion pour les nouvelles technologies et ma capacité à travailler en équipe font de moi un candidat idéal pour intégrer votre équipe dynamique.

Je serais ravi de vous rencontrer pour discuter de ma candidature et vous présenter plus en détail mon parcours.

Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

Jean Dupont`,
    },
    {
      id: "2",
      title: "Lettre de motivation - Digital Agency",
      company: "Digital Agency CI",
      jobTitle: "Chef de Projet Digital",
      createdAt: "2024-01-12",
      updatedAt: "2024-01-14",
      status: "draft",
      content: `Madame, Monsieur,

Je souhaite postuler au poste de Chef de Projet Digital chez Digital Agency CI.

[Brouillon en cours de rédaction...]`,
    },
  ]);

  const filteredLetters = coverLetters.filter(
    (letter) =>
      letter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      letter.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenerate = async () => {
    if (!generatorData.company || !generatorData.jobTitle) return;

    setIsGenerating(true);
    // Simulation de génération
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Créer une nouvelle lettre générée
    const newLetter: CoverLetter = {
      id: Date.now().toString(),
      title: `Lettre de motivation - ${generatorData.company}`,
      company: generatorData.company,
      jobTitle: generatorData.jobTitle,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      status: "completed",
      content: `Madame, Monsieur,

Je me permets de vous adresser ma candidature pour le poste de ${generatorData.jobTitle} au sein de ${generatorData.company}.

Fort d'une solide expérience professionnelle, j'ai développé des compétences qui correspondent parfaitement aux exigences de ce poste. Votre entreprise représente pour moi une opportunité exceptionnelle de contribuer à des projets stimulants.

${generatorData.jobDescription ? `En analysant la description du poste, j'ai identifié plusieurs points où mon profil correspond particulièrement :\n${generatorData.jobDescription.substring(0, 200)}...\n` : ""}
Je serais ravi de vous rencontrer pour discuter de ma candidature et vous présenter plus en détail mon parcours et mes motivations.

Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

Jean Dupont`,
    };

    setCoverLetters((prev) => [newLetter, ...prev]);
    setIsGenerating(false);
    setShowGenerator(false);
    setGeneratorData({ company: "", jobTitle: "", jobDescription: "" });
  };

  // Voir une lettre
  const handleView = (letter: CoverLetter) => {
    setSelectedLetter(letter);
    setShowViewModal(true);
  };

  // Modifier une lettre
  const handleEdit = (letter: CoverLetter) => {
    setSelectedLetter(letter);
    setEditContent(letter.content || "");
    setShowEditModal(true);
  };

  // Sauvegarder les modifications
  const handleSaveEdit = () => {
    if (!selectedLetter) return;
    setCoverLetters((prev) =>
      prev.map((l) =>
        l.id === selectedLetter.id
          ? { ...l, content: editContent, updatedAt: new Date().toISOString().split("T")[0], status: "completed" as const }
          : l
      )
    );
    setShowEditModal(false);
    setSelectedLetter(null);
  };

  // Copier le contenu
  const handleCopy = async (letter: CoverLetter) => {
    if (letter.content) {
      await navigator.clipboard.writeText(letter.content);
      setCopiedId(letter.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // Télécharger en TXT
  const handleDownload = (letter: CoverLetter) => {
    if (!letter.content) return;
    const blob = new Blob([letter.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${letter.title.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Supprimer une lettre
  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette lettre ?")) {
      setCoverLetters((prev) => prev.filter((l) => l.id !== id));
    }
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
          <h1 className="text-2xl font-bold text-gray-900">Lettres de motivation</h1>
          <p className="text-gray-600">
            Générez et gérez vos lettres de motivation personnalisées
          </p>
        </div>
        <Button onClick={() => setShowGenerator(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle lettre
        </Button>
      </div>

      {/* Générateur de lettre */}
      {showGenerator && (
        <Card className="border-2 border-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Générer une lettre de motivation
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowGenerator(false)}
              >
                Annuler
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l&apos;entreprise *
                </label>
                <input
                  type="text"
                  value={generatorData.company}
                  onChange={(e) =>
                    setGeneratorData({ ...generatorData, company: e.target.value })
                  }
                  placeholder="Ex: TechCorp Abidjan"
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Poste visé *
                </label>
                <input
                  type="text"
                  value={generatorData.jobTitle}
                  onChange={(e) =>
                    setGeneratorData({ ...generatorData, jobTitle: e.target.value })
                  }
                  placeholder="Ex: Développeur Full Stack"
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description du poste (optionnel)
                </label>
                <textarea
                  value={generatorData.jobDescription}
                  onChange={(e) =>
                    setGeneratorData({
                      ...generatorData,
                      jobDescription: e.target.value,
                    })
                  }
                  placeholder="Collez la description du poste pour une lettre plus personnalisée..."
                  className="w-full h-32 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <Button
                onClick={handleGenerate}
                disabled={
                  !generatorData.company || !generatorData.jobTitle || isGenerating
                }
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Générer la lettre (5 crédits)
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recherche */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une lettre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </CardContent>
      </Card>

      {/* Liste des lettres */}
      {filteredLetters.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucune lettre de motivation
            </h3>
            <p className="text-gray-500 mb-6">
              Créez votre première lettre de motivation personnalisée avec notre IA.
            </p>
            <Button onClick={() => setShowGenerator(true)}>
              <Sparkles className="w-4 h-4 mr-2" />
              Générer une lettre
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredLetters.map((letter) => (
            <Card key={letter.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{letter.title}</h3>
                      <p className="text-sm text-gray-500">{letter.jobTitle}</p>
                    </div>
                  </div>
                  <Badge
                    variant={letter.status === "completed" ? "default" : "secondary"}
                  >
                    {letter.status === "completed" ? "Terminée" : "Brouillon"}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" />
                    {letter.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(letter.updatedAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => handleView(letter)}>
                    <Eye className="w-4 h-4 mr-1" />
                    Voir
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(letter)}>
                    <Edit className="w-4 h-4 mr-1" />
                    Modifier
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleCopy(letter)} title="Copier">
                    {copiedId === letter.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDownload(letter)} title="Télécharger">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDelete(letter.id)} title="Supprimer">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Conseils */}
      <Card className="bg-gradient-to-r from-primary/5 to-blue-500/5 border-primary/20">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            💡 Conseils pour une lettre efficace
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Personnalisez chaque lettre pour l&apos;entreprise visée</li>
            <li>• Mentionnez des projets ou valeurs spécifiques de l&apos;entreprise</li>
            <li>• Expliquez pourquoi vous êtes le candidat idéal</li>
            <li>• Gardez un ton professionnel mais authentique</li>
            <li>• Relisez et corrigez avant d&apos;envoyer</li>
          </ul>
        </CardContent>
      </Card>

      {/* Modal Voir */}
      {showViewModal && selectedLetter && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{selectedLetter.title}</h2>
                <p className="text-sm text-gray-500">{selectedLetter.company} • {selectedLetter.jobTitle}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowViewModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <CardContent className="p-6 overflow-auto max-h-[60vh]">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {selectedLetter.content}
              </div>
            </CardContent>
            <div className="flex items-center justify-end gap-2 p-4 border-t bg-gray-50">
              <Button variant="outline" onClick={() => handleCopy(selectedLetter)}>
                {copiedId === selectedLetter.id ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
                {copiedId === selectedLetter.id ? "Copié !" : "Copier"}
              </Button>
              <Button variant="outline" onClick={() => handleDownload(selectedLetter)}>
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
              <Button onClick={() => { setShowViewModal(false); handleEdit(selectedLetter); }}>
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Modal Modifier */}
      {showEditModal && selectedLetter && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Modifier la lettre</h2>
                <p className="text-sm text-gray-500">{selectedLetter.company} • {selectedLetter.jobTitle}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowEditModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <CardContent className="p-6">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full h-[50vh] p-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none text-gray-700 leading-relaxed"
                placeholder="Contenu de votre lettre de motivation..."
              />
            </CardContent>
            <div className="flex items-center justify-end gap-2 p-4 border-t bg-gray-50">
              <Button variant="outline" onClick={() => setShowEditModal(false)}>
                Annuler
              </Button>
              <Button onClick={handleSaveEdit}>
                <Check className="w-4 h-4 mr-2" />
                Enregistrer
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
