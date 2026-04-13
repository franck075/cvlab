"use client";

import { useState } from "react";
import {
  MessageSquare,
  Search,
  Filter,
  Mail,
  MailOpen,
  Trash2,
  Reply,
  Star,
  Clock,
  User,
  Phone,
  X,
  Check,
  Archive,
  MoreVertical,
  Send,
} from "lucide-react";
import { Button, Card, Input, Badge } from "@/components/ui";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  isStarred: boolean;
  respondedAt: Date | null;
  userId: string | null;
  createdAt: Date;
}

// Données mockées
const mockMessages: ContactMessage[] = [
  {
    id: "1",
    name: "Jean Dupont",
    email: "jean@example.com",
    phone: "+225 07 00 00 00 01",
    subject: "Question sur les crédits",
    message:
      "Bonjour, j'aimerais savoir comment fonctionnent les crédits sur votre plateforme. Est-ce que les crédits expirent ? Peut-on les transférer à un autre utilisateur ? Merci d'avance pour votre réponse.",
    isRead: false,
    isStarred: false,
    respondedAt: null,
    userId: "user1",
    createdAt: new Date(Date.now() - 1800000),
  },
  {
    id: "2",
    name: "Marie Koné",
    email: "marie@example.com",
    phone: "+225 05 00 00 00 02",
    subject: "Problème de paiement",
    message:
      "J'ai effectué un paiement via Orange Money mais mes crédits n'ont pas été ajoutés. La référence de la transaction est CP-123456. Pouvez-vous vérifier svp ?",
    isRead: false,
    isStarred: true,
    respondedAt: null,
    userId: "user2",
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "3",
    name: "Kouassi Ama",
    email: "kouassi@example.com",
    phone: null,
    subject: "Demande de partenariat",
    message:
      "Bonjour l'équipe CVLab, je représente une agence de recrutement basée à Abidjan. Nous serions intéressés par un partenariat pour proposer vos services à nos candidats. Pouvons-nous organiser un appel ?",
    isRead: true,
    isStarred: true,
    respondedAt: new Date(Date.now() - 86400000),
    userId: null,
    createdAt: new Date(Date.now() - 172800000),
  },
  {
    id: "4",
    name: "Fatou Diallo",
    email: "fatou@example.com",
    phone: "+225 01 00 00 00 04",
    subject: "Bug sur le CV builder",
    message:
      "Quand j'essaie d'ajouter une nouvelle expérience professionnelle, le formulaire se ferme automatiquement et je perds mes données. Ce bug se produit sur Chrome mobile.",
    isRead: true,
    isStarred: false,
    respondedAt: null,
    userId: "user4",
    createdAt: new Date(Date.now() - 259200000),
  },
  {
    id: "5",
    name: "Ibrahim Touré",
    email: "ibrahim@example.com",
    phone: "+225 07 00 00 00 05",
    subject: "Félicitations",
    message:
      "Je voulais juste vous féliciter pour votre plateforme ! J'ai réussi à décrocher un entretien grâce à mon CV créé sur CVLab. L'analyse IA m'a été très utile. Continuez comme ça !",
    isRead: true,
    isStarred: false,
    respondedAt: new Date(Date.now() - 432000000),
    userId: "user5",
    createdAt: new Date(Date.now() - 604800000),
  },
];

export default function MessagesPage() {
  const [messages, setMessages] = useState(mockMessages);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "starred">("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null
  );
  const [replyContent, setReplyContent] = useState("");
  const [showReplyForm, setShowReplyForm] = useState(false);

  const unreadCount = messages.filter((m) => !m.isRead).length;
  const starredCount = messages.filter((m) => m.isStarred).length;

  const filteredMessages = messages.filter((m) => {
    const matchesSearch =
      !searchQuery ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "unread" && !m.isRead) ||
      (filter === "starred" && m.isStarred);

    return matchesSearch && matchesFilter;
  });

  const handleMarkAsRead = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
    );
  };

  const handleToggleStar = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isStarred: !m.isStarred } : m))
    );
  };

  const handleDelete = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  const handleSelectMessage = (message: ContactMessage) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      handleMarkAsRead(message.id);
    }
    setShowReplyForm(false);
    setReplyContent("");
  };

  const handleSendReply = () => {
    if (!replyContent.trim() || !selectedMessage) return;

    setMessages((prev) =>
      prev.map((m) =>
        m.id === selectedMessage.id
          ? { ...m, respondedAt: new Date() }
          : m
      )
    );

    setShowReplyForm(false);
    setReplyContent("");
    // Ici on enverrait normalement l'email
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return "À l'instant";
    if (diff < 3600000) return `Il y a ${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `Il y a ${Math.floor(diff / 3600000)}h`;
    if (diff < 604800000) return `Il y a ${Math.floor(diff / 86400000)}j`;

    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-500 mt-1">
            Gérez les messages de contact reçus
          </p>
        </div>
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <Badge className="bg-red-100 text-red-700">
              {unreadCount} non lu{unreadCount > 1 ? "s" : ""}
            </Badge>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          className={`p-4 cursor-pointer transition-colors ${
            filter === "all" ? "ring-2 ring-blue-500" : ""
          }`}
          onClick={() => setFilter("all")}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <MessageSquare className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{messages.length}</p>
              <p className="text-sm text-gray-500">Tous les messages</p>
            </div>
          </div>
        </Card>
        <Card
          className={`p-4 cursor-pointer transition-colors ${
            filter === "unread" ? "ring-2 ring-blue-500" : ""
          }`}
          onClick={() => setFilter("unread")}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-100">
              <Mail className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{unreadCount}</p>
              <p className="text-sm text-gray-500">Non lus</p>
            </div>
          </div>
        </Card>
        <Card
          className={`p-4 cursor-pointer transition-colors ${
            filter === "starred" ? "ring-2 ring-blue-500" : ""
          }`}
          onClick={() => setFilter("starred")}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-100">
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{starredCount}</p>
              <p className="text-sm text-gray-500">Favoris</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-12 gap-6">
        {/* Liste des messages */}
        <div className="col-span-12 lg:col-span-5">
          <Card className="overflow-hidden">
            {/* Recherche */}
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Liste */}
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {filteredMessages.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>Aucun message trouvé</p>
                </div>
              ) : (
                filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    onClick={() => handleSelectMessage(message)}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedMessage?.id === message.id
                        ? "bg-blue-50"
                        : "hover:bg-gray-50"
                    } ${!message.isRead ? "bg-blue-50/50" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {!message.isRead ? (
                          <Mail className="h-5 w-5 text-blue-600" />
                        ) : (
                          <MailOpen className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p
                            className={`font-medium truncate ${
                              !message.isRead ? "text-gray-900" : "text-gray-600"
                            }`}
                          >
                            {message.name}
                          </p>
                          <div className="flex items-center gap-2">
                            {message.isStarred && (
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            )}
                            <span className="text-xs text-gray-400">
                              {formatDate(message.createdAt)}
                            </span>
                          </div>
                        </div>
                        <p
                          className={`text-sm truncate ${
                            !message.isRead ? "text-gray-700" : "text-gray-500"
                          }`}
                        >
                          {message.subject}
                        </p>
                        <p className="text-xs text-gray-400 truncate mt-1">
                          {message.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Détail du message */}
        <div className="col-span-12 lg:col-span-7">
          {selectedMessage ? (
            <Card className="p-6">
              {/* En-tête */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {selectedMessage.subject}
                  </h2>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {selectedMessage.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {selectedMessage.email}
                    </span>
                    {selectedMessage.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {selectedMessage.phone}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleStar(selectedMessage.id)}
                    className={`p-2 rounded hover:bg-gray-100 ${
                      selectedMessage.isStarred ? "text-yellow-500" : "text-gray-400"
                    }`}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        selectedMessage.isStarred ? "fill-yellow-500" : ""
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-2 rounded hover:bg-gray-100 text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock className="h-4 w-4" />
                Reçu le{" "}
                {selectedMessage.createdAt.toLocaleDateString("fr-FR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>

              {/* Statut réponse */}
              {selectedMessage.respondedAt && (
                <div className="flex items-center gap-2 text-sm text-green-600 mb-4 p-3 bg-green-50 rounded-lg">
                  <Check className="h-4 w-4" />
                  Répondu le{" "}
                  {selectedMessage.respondedAt.toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              )}

              {/* Message */}
              <div className="prose prose-sm max-w-none mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t">
                {!showReplyForm ? (
                  <Button onClick={() => setShowReplyForm(true)}>
                    <Reply className="h-4 w-4 mr-2" />
                    Répondre
                  </Button>
                ) : (
                  <div className="w-full space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Répondre à {selectedMessage.email}
                      </label>
                      <textarea
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        placeholder="Écrivez votre réponse..."
                        rows={4}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <Button onClick={handleSendReply} disabled={!replyContent.trim()}>
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setShowReplyForm(false);
                          setReplyContent("");
                        }}
                      >
                        Annuler
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center">
              <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Sélectionnez un message
              </h3>
              <p className="text-gray-500">
                Cliquez sur un message dans la liste pour voir son contenu
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
