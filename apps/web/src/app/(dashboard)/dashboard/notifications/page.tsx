"use client";

import { useState } from "react";
import { Button, Card, CardContent, Badge } from "@/components/ui";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Filter,
  Briefcase,
  FileText,
  CreditCard,
  Gift,
  AlertCircle,
  Info,
  CheckCircle,
  Clock,
  MoreVertical,
} from "lucide-react";

type NotificationType = "job" | "application" | "credit" | "promo" | "system";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

const typeConfig: Record<
  NotificationType,
  { icon: React.ComponentType<{ className?: string }>; color: string; bg: string }
> = {
  job: { icon: Briefcase, color: "text-blue-600", bg: "bg-blue-100" },
  application: { icon: FileText, color: "text-purple-600", bg: "bg-purple-100" },
  credit: { icon: CreditCard, color: "text-green-600", bg: "bg-green-100" },
  promo: { icon: Gift, color: "text-amber-600", bg: "bg-amber-100" },
  system: { icon: Info, color: "text-gray-600", bg: "bg-gray-100" },
};

export default function NotificationsPage() {
  const [filter, setFilter] = useState<NotificationType | "all" | "unread">("all");

  // Données de démonstration
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Bienvenue sur CVLab !",
      message:
        "Votre compte administrateur a été créé avec succès. Vous avez reçu 9999 crédits gratuits.",
      type: "system",
      isRead: false,
      createdAt: "2024-01-20T10:00:00",
      actionUrl: "/dashboard",
    },
    {
      id: "2",
      title: "Nouvelle offre correspondant à votre profil",
      message:
        "Le poste de Développeur Full Stack chez TechCorp Abidjan correspond à 92% avec votre CV.",
      type: "job",
      isRead: false,
      createdAt: "2024-01-19T14:30:00",
      actionUrl: "/dashboard/jobs/1",
    },
    {
      id: "3",
      title: "Votre CV a été consulté",
      message:
        "Un recruteur de Digital Agency CI a consulté votre candidature pour le poste de Chef de Projet.",
      type: "application",
      isRead: true,
      createdAt: "2024-01-18T09:15:00",
      actionUrl: "/dashboard/applications",
    },
    {
      id: "4",
      title: "Offre spéciale : -30% sur les crédits",
      message:
        "Profitez de -30% sur tous les packs de crédits jusqu'au 31 janvier. Utilisez le code CVLAB30.",
      type: "promo",
      isRead: true,
      createdAt: "2024-01-17T12:00:00",
      actionUrl: "/dashboard/credits",
    },
    {
      id: "5",
      title: "Entretien confirmé",
      message:
        "Votre entretien avec TechCorp Abidjan est confirmé pour le 25 janvier à 10h00.",
      type: "application",
      isRead: true,
      createdAt: "2024-01-16T16:45:00",
      actionUrl: "/dashboard/interviews",
    },
  ]);

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.isRead;
    return n.type === filter;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays < 7) return `Il y a ${diffDays}j`;

    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            Notifications
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white">{unreadCount}</Badge>
            )}
          </h1>
          <p className="text-gray-600">
            Restez informé de l&apos;actualité de vos candidatures
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCheck className="w-4 h-4 mr-2" />
            Tout marquer comme lu
          </Button>
        )}
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              Toutes
            </Button>
            <Button
              variant={filter === "unread" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("unread")}
            >
              Non lues
              {unreadCount > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </Button>
            <Button
              variant={filter === "job" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("job")}
            >
              <Briefcase className="w-4 h-4 mr-1" />
              Emploi
            </Button>
            <Button
              variant={filter === "application" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("application")}
            >
              <FileText className="w-4 h-4 mr-1" />
              Candidatures
            </Button>
            <Button
              variant={filter === "promo" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("promo")}
            >
              <Gift className="w-4 h-4 mr-1" />
              Promos
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Liste des notifications */}
      {filteredNotifications.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucune notification
            </h3>
            <p className="text-gray-500">
              {filter === "unread"
                ? "Vous avez lu toutes vos notifications"
                : "Vous n'avez pas encore de notifications"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => {
            const typeInfo = typeConfig[notification.type];
            const TypeIcon = typeInfo.icon;

            return (
              <Card
                key={notification.id}
                className={`transition-all hover:shadow-md ${
                  !notification.isRead ? "border-l-4 border-l-primary bg-primary/5" : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${typeInfo.bg}`}
                    >
                      <TypeIcon className={`w-5 h-5 ${typeInfo.color}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3
                            className={`font-medium ${
                              !notification.isRead
                                ? "text-gray-900"
                                : "text-gray-700"
                            }`}
                          >
                            {notification.title}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDate(notification.createdAt)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          {!notification.isRead && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-2 text-gray-400 hover:text-primary rounded-lg hover:bg-gray-100"
                              title="Marquer comme lu"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {notification.actionUrl && (
                        <a
                          href={notification.actionUrl}
                          className="inline-flex items-center text-sm text-primary font-medium mt-3 hover:underline"
                        >
                          Voir les détails →
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Préférences */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">
                Préférences de notification
              </h3>
              <p className="text-sm text-gray-500">
                Personnalisez les notifications que vous souhaitez recevoir
              </p>
            </div>
            <a href="/dashboard/settings">
              <Button variant="outline">Gérer les préférences</Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
