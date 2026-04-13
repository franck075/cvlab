"use client";

import { useState } from "react";
import { Button, Card, CardContent, Badge, Input, Label } from "@/components/ui";
import {
  Calendar,
  Clock,
  Building2,
  Video,
  MapPin,
  Phone,
  Plus,
  Sparkles,
  MessageSquare,
  Target,
  CheckCircle,
  Loader2,
  Play,
  BookOpen,
  X,
  Eye,
  Lightbulb,
} from "lucide-react";

interface Interview {
  id: string;
  company: string;
  jobTitle: string;
  date: string;
  time: string;
  type: "video" | "phone" | "onsite";
  status: "upcoming" | "completed" | "cancelled";
  location?: string;
  notes?: string;
}

interface PrepQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  exampleAnswer?: string;
}

export default function InterviewsPage() {
  const [activeTab, setActiveTab] = useState<"upcoming" | "preparation">("upcoming");
  const [isGenerating, setIsGenerating] = useState(false);
  const [prepQuestions, setPrepQuestions] = useState<PrepQuestion[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAnswerModal, setShowAnswerModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<PrepQuestion | null>(null);
  const [newInterview, setNewInterview] = useState({
    company: "",
    jobTitle: "",
    date: "",
    time: "",
    type: "video" as "video" | "phone" | "onsite",
    location: "",
    notes: "",
  });

  // État pour les entretiens
  const [interviews, setInterviews] = useState<Interview[]>([
    {
      id: "1",
      company: "TechCorp Abidjan",
      jobTitle: "Développeur Full Stack",
      date: "2024-01-25",
      time: "10:00",
      type: "video",
      status: "upcoming",
      notes: "Préparer des exemples de projets React",
    },
    {
      id: "2",
      company: "Digital Agency CI",
      jobTitle: "Chef de Projet Digital",
      date: "2024-01-28",
      time: "14:30",
      type: "onsite",
      status: "upcoming",
      location: "Cocody, Abidjan",
    },
    {
      id: "3",
      company: "StartUp Labs",
      jobTitle: "Développeur React",
      date: "2024-01-10",
      time: "11:00",
      type: "phone",
      status: "completed",
    },
  ]);

  // Ajouter un entretien
  const handleAddInterview = () => {
    if (!newInterview.company || !newInterview.jobTitle || !newInterview.date || !newInterview.time) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    const interview: Interview = {
      id: Date.now().toString(),
      company: newInterview.company,
      jobTitle: newInterview.jobTitle,
      date: newInterview.date,
      time: newInterview.time,
      type: newInterview.type,
      status: "upcoming",
      location: newInterview.location || undefined,
      notes: newInterview.notes || undefined,
    };

    setInterviews((prev) => [interview, ...prev]);
    setShowAddModal(false);
    setNewInterview({
      company: "",
      jobTitle: "",
      date: "",
      time: "",
      type: "video",
      location: "",
      notes: "",
    });
  };

  // Préparer un entretien (aller à l'onglet préparation)
  const handlePrepare = (interview: Interview) => {
    setActiveTab("preparation");
    // Générer automatiquement les questions si pas encore fait
    if (prepQuestions.length === 0) {
      handleGenerateQuestions();
    }
  };

  // Voir exemple de réponse
  const handleViewAnswer = (question: PrepQuestion) => {
    setSelectedQuestion(question);
    setShowAnswerModal(true);
  };

  const typeConfig = {
    video: { icon: Video, label: "Visioconférence", color: "bg-blue-100 text-blue-700" },
    phone: { icon: Phone, label: "Téléphone", color: "bg-green-100 text-green-700" },
    onsite: { icon: MapPin, label: "Sur site", color: "bg-purple-100 text-purple-700" },
  };

  const handleGenerateQuestions = async () => {
    setIsGenerating(true);
    // Simulation de génération
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setPrepQuestions([
      {
        id: "1",
        question: "Parlez-moi de vous et de votre parcours professionnel.",
        category: "Présentation",
        difficulty: "easy",
        exampleAnswer: `Je suis développeur Full Stack avec 5 ans d'expérience dans la création d'applications web modernes.

J'ai débuté ma carrière chez StartupCI où j'ai développé mes compétences en React et Node.js. Ensuite, j'ai rejoint TechCorp Abidjan où j'ai eu l'opportunité de diriger une équipe de 3 développeurs et d'optimiser les performances de nos applications de 40%.

Ce qui me passionne dans ce métier, c'est la possibilité de résoudre des problèmes complexes et de créer des solutions qui ont un impact réel sur les utilisateurs. Je suis particulièrement intéressé par les technologies modernes comme TypeScript et les architectures microservices.

Aujourd'hui, je recherche une opportunité qui me permettrait de continuer à évoluer techniquement tout en contribuant à des projets ambitieux.`,
      },
      {
        id: "2",
        question: "Pourquoi avez-vous postulé à ce poste ?",
        category: "Motivation",
        difficulty: "easy",
        exampleAnswer: `J'ai postulé à ce poste pour trois raisons principales :

1. **Votre entreprise** : J'admire votre engagement envers l'innovation technologique en Côte d'Ivoire. Vos projets récents, notamment [mentionner un projet spécifique], démontrent une vision que je partage.

2. **Le poste lui-même** : Les responsabilités décrites correspondent parfaitement à mes compétences et à mes aspirations. L'opportunité de travailler sur [technologies/projets mentionnés dans l'offre] m'enthousiasme particulièrement.

3. **L'évolution professionnelle** : Je vois ce poste comme une excellente opportunité de développer mes compétences en [domaine spécifique] tout en apportant mon expertise à votre équipe.

Je suis convaincu que ma combinaison d'expérience technique et de soft skills serait un atout pour votre équipe.`,
      },
      {
        id: "3",
        question: "Décrivez un projet dont vous êtes particulièrement fier.",
        category: "Expérience",
        difficulty: "medium",
        exampleAnswer: `Le projet dont je suis le plus fier est la refonte complète de la plateforme e-commerce de mon précédent employeur.

**Le contexte** : L'ancienne plateforme était lente, difficile à maintenir et perdait des clients à cause de problèmes de performance.

**Mon rôle** : J'ai dirigé l'équipe technique de 3 développeurs et j'étais responsable de l'architecture et des choix technologiques.

**Les actions** :
- Migration vers une architecture React/Node.js moderne
- Mise en place de CI/CD avec GitHub Actions
- Optimisation des requêtes base de données
- Implementation d'un cache Redis

**Les résultats** :
- Temps de chargement réduit de 40%
- Augmentation du taux de conversion de 25%
- Réduction des bugs en production de 60%

Ce projet m'a appris l'importance de bien planifier, de communiquer clairement avec l'équipe et les stakeholders, et de mesurer l'impact de nos actions.`,
      },
      {
        id: "4",
        question: "Comment gérez-vous les conflits au sein d'une équipe ?",
        category: "Soft Skills",
        difficulty: "medium",
        exampleAnswer: `Je gère les conflits en suivant une approche structurée :

**1. Écoute active** : Je prends le temps d'écouter toutes les parties impliquées séparément pour comprendre les différentes perspectives sans jugement.

**2. Identification du problème réel** : Souvent, le conflit visible cache un problème plus profond (manque de communication, attentes floues, stress).

**3. Recherche de solutions communes** : Je réunis les parties pour trouver une solution qui satisfait tout le monde, en me concentrant sur les objectifs communs plutôt que sur les positions individuelles.

**Exemple concret** : Dans mon équipe précédente, deux développeurs étaient en désaccord sur l'architecture d'un module. J'ai organisé une réunion technique où chacun a pu présenter ses arguments. Nous avons finalement créé une solution hybride qui combinait les avantages des deux approches.

**Résultat** : Non seulement le conflit a été résolu, mais l'équipe est devenue plus collaborative car chacun a compris l'importance de communiquer ses idées constructivement.`,
      },
      {
        id: "5",
        question: "Quelle est votre plus grande faiblesse ?",
        category: "Personnel",
        difficulty: "hard",
        exampleAnswer: `Ma plus grande faiblesse a été ma tendance au perfectionnisme, qui parfois me faisait passer trop de temps sur des détails.

**Comment j'en ai pris conscience** : Lors d'un projet avec des délais serrés, j'ai réalisé que mon attention excessive aux détails ralentissait l'équipe.

**Ce que j'ai fait pour m'améliorer** :
- J'ai appris à définir des critères "assez bon" pour chaque tâche
- J'utilise maintenant la méthode du timeboxing pour limiter le temps sur chaque tâche
- Je demande régulièrement des feedbacks pour valider que je suis sur la bonne voie

**Les résultats** : Je suis maintenant capable de livrer des projets de qualité dans les délais impartis, tout en maintenant mes standards élevés pour les éléments vraiment critiques.

Cette expérience m'a aussi appris l'importance de prioriser et de faire des compromis intelligents.`,
      },
      {
        id: "6",
        question: "Où vous voyez-vous dans 5 ans ?",
        category: "Carrière",
        difficulty: "medium",
        exampleAnswer: `Dans 5 ans, je me vois avoir évolué sur deux axes principaux :

**Sur le plan technique** : Je souhaite devenir un expert reconnu dans les architectures cloud et microservices. Je prévois de passer des certifications AWS et de contribuer à des projets open source.

**Sur le plan leadership** : J'aimerais avoir la responsabilité de diriger une équipe technique, en combinant mon expertise technique avec des compétences en management.

**Pourquoi votre entreprise** : Ce qui m'attire chez vous, c'est la possibilité de grandir avec l'entreprise. Vos projets ambitieux et votre culture d'innovation créent un environnement idéal pour atteindre ces objectifs.

Je suis convaincu que ce poste est la prochaine étape logique de mon parcours, et je suis motivé à apporter ma contribution tout en continuant à apprendre et à évoluer au sein de votre équipe.`,
      },
    ]);

    setIsGenerating(false);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-amber-100 text-amber-700";
      case "hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const upcomingInterviews = interviews.filter((i) => i.status === "upcoming");
  const pastInterviews = interviews.filter((i) => i.status !== "upcoming");

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Entretiens</h1>
          <p className="text-gray-600">
            Gérez vos entretiens et préparez-vous efficacement
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un entretien
        </Button>
      </div>

      {/* Onglets */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === "upcoming"
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          Mes entretiens
        </button>
        <button
          onClick={() => setActiveTab("preparation")}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === "preparation"
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          <Target className="w-4 h-4 inline mr-2" />
          Préparation
        </button>
      </div>

      {activeTab === "upcoming" && (
        <div className="space-y-6">
          {/* Entretiens à venir */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Entretiens à venir ({upcomingInterviews.length})
            </h2>
            {upcomingInterviews.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Aucun entretien prévu</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {upcomingInterviews.map((interview) => {
                  const typeInfo = typeConfig[interview.type];
                  const TypeIcon = typeInfo.icon;

                  return (
                    <Card key={interview.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Building2 className="w-7 h-7 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">
                                {interview.jobTitle}
                              </h3>
                              <p className="text-primary">{interview.company}</p>
                              <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(interview.date)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {interview.time}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <Badge className={typeInfo.color}>
                              <TypeIcon className="w-3 h-3 mr-1" />
                              {typeInfo.label}
                            </Badge>
                            <Button variant="outline" size="sm" onClick={() => handlePrepare(interview)}>
                              <Sparkles className="w-4 h-4 mr-1" />
                              Préparer
                            </Button>
                          </div>
                        </div>

                        {interview.notes && (
                          <div className="mt-4 p-3 bg-amber-50 rounded-lg text-sm text-amber-800">
                            <strong>Note :</strong> {interview.notes}
                          </div>
                        )}

                        {interview.location && (
                          <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            {interview.location}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Historique */}
          {pastInterviews.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Historique
              </h2>
              <div className="space-y-4">
                {pastInterviews.map((interview) => (
                  <Card key={interview.id} className="opacity-75">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {interview.jobTitle} - {interview.company}
                            </p>
                            <p className="text-sm text-gray-500">
                              {formatDate(interview.date)}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary">Terminé</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "preparation" && (
        <div className="space-y-6">
          {/* Générateur de questions */}
          <Card className="bg-gradient-to-r from-primary to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold mb-2">
                    Préparation avec l&apos;IA
                  </h2>
                  <p className="text-blue-100">
                    Générez des questions d&apos;entretien personnalisées et
                    entraînez-vous avec notre simulateur.
                  </p>
                </div>
                <Button
                  onClick={handleGenerateQuestions}
                  disabled={isGenerating}
                  className="bg-white text-primary hover:bg-blue-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Génération...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Générer des questions (10 crédits)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Questions générées */}
          {prepQuestions.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Questions d&apos;entraînement
              </h2>
              <div className="space-y-4">
                {prepQuestions.map((question, index) => (
                  <Card key={question.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{question.category}</Badge>
                            <Badge className={getDifficultyColor(question.difficulty)}>
                              {question.difficulty === "easy"
                                ? "Facile"
                                : question.difficulty === "medium"
                                ? "Moyen"
                                : "Difficile"}
                            </Badge>
                          </div>
                          <p className="text-gray-900 font-medium">
                            {question.question}
                          </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleViewAnswer(question)}>
                          <Eye className="w-4 h-4 mr-1" />
                          Voir exemple
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Conseils */}
          <Card className="bg-gray-50">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Conseils pour réussir votre entretien
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Renseignez-vous sur l&apos;entreprise et ses valeurs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Préparez des exemples concrets de vos réalisations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Préparez des questions à poser au recruteur</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Arrivez 10-15 minutes en avance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>Adoptez une posture confiante et souriez</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal Ajouter un entretien */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Ajouter un entretien</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="company">Entreprise *</Label>
                  <Input
                    id="company"
                    value={newInterview.company}
                    onChange={(e) => setNewInterview({ ...newInterview, company: e.target.value })}
                    placeholder="Nom de l'entreprise"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="jobTitle">Poste *</Label>
                  <Input
                    id="jobTitle"
                    value={newInterview.jobTitle}
                    onChange={(e) => setNewInterview({ ...newInterview, jobTitle: e.target.value })}
                    placeholder="Titre du poste"
                  />
                </div>
                <div>
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newInterview.date}
                    onChange={(e) => setNewInterview({ ...newInterview, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Heure *</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newInterview.time}
                    onChange={(e) => setNewInterview({ ...newInterview, time: e.target.value })}
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="type">Type d'entretien</Label>
                  <select
                    id="type"
                    value={newInterview.type}
                    onChange={(e) => setNewInterview({ ...newInterview, type: e.target.value as "video" | "phone" | "onsite" })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="video">Visioconférence</option>
                    <option value="phone">Téléphone</option>
                    <option value="onsite">Sur site</option>
                  </select>
                </div>
                {newInterview.type === "onsite" && (
                  <div className="col-span-2">
                    <Label htmlFor="location">Lieu</Label>
                    <Input
                      id="location"
                      value={newInterview.location}
                      onChange={(e) => setNewInterview({ ...newInterview, location: e.target.value })}
                      placeholder="Adresse"
                    />
                  </div>
                )}
                <div className="col-span-2">
                  <Label htmlFor="notes">Notes</Label>
                  <textarea
                    id="notes"
                    value={newInterview.notes}
                    onChange={(e) => setNewInterview({ ...newInterview, notes: e.target.value })}
                    placeholder="Notes ou rappels..."
                    className="w-full h-20 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                  />
                </div>
              </div>
            </CardContent>
            <div className="flex items-center justify-end gap-2 p-4 border-t bg-gray-50">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                Annuler
              </Button>
              <Button onClick={handleAddInterview}>
                <Plus className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Modal Exemple de réponse */}
      {showAnswerModal && selectedQuestion && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-semibold text-gray-900">Exemple de réponse</h2>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowAnswerModal(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <CardContent className="p-6 overflow-auto max-h-[70vh]">
              <div className="mb-4 p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-medium text-gray-900">{selectedQuestion.question}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">{selectedQuestion.category}</Badge>
                  <Badge className={getDifficultyColor(selectedQuestion.difficulty)}>
                    {selectedQuestion.difficulty === "easy" ? "Facile" : selectedQuestion.difficulty === "medium" ? "Moyen" : "Difficile"}
                  </Badge>
                </div>
              </div>
              <div className="prose prose-sm max-w-none">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">💡 Exemple de réponse structurée :</h4>
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                  {selectedQuestion.exampleAnswer}
                </div>
              </div>
              <div className="mt-4 p-3 bg-amber-50 rounded-lg text-sm text-amber-800">
                <strong>Conseil :</strong> Adaptez cette réponse à votre propre parcours et expérience. L'authenticité est essentielle lors d'un entretien.
              </div>
            </CardContent>
            <div className="flex items-center justify-end p-4 border-t bg-gray-50">
              <Button onClick={() => setShowAnswerModal(false)}>
                Fermer
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
