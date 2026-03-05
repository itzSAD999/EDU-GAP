import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type NotificationType = 'info' | 'success' | 'warning' | 'error' | 'alert' | 'xp';

export interface AppNotification {
    id: string;
    type: NotificationType;
    title: string;
    message: string;
    createdAt: Date;
    read: boolean;
    link?: string;
    actionLabel?: string;
}

interface NotificationContextProps {
    notifications: AppNotification[];
    unreadCount: number;
    addNotification: (notification: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useState<AppNotification[]>([
        {
            id: 'demo-1',
            type: 'alert',
            title: 'Gap Detected',
            message: 'A significant gap was identified in "Cell Biology: Osmosis". A new targeted quiz is ready for you.',
            createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
            read: false,
            link: '/student/practice'
        },
        {
            id: 'demo-2',
            type: 'xp',
            title: 'Daily Login Reward',
            message: '+20 XP awarded for continuing your daily learning streak. Keep it up!',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
            read: true
        },
        {
            id: 'demo-3',
            type: 'info',
            title: 'System Update',
            message: 'Interactive Practice Sessions are now live! Try out the new Multiple Choice and Fill-in modes.',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
            read: true
        }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const addNotification = useCallback((notification: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
        const newNotification: AppNotification = {
            ...notification,
            id: crypto.randomUUID(),
            createdAt: new Date(),
            read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
    }, []);

    const markAsRead = useCallback((id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }, []);

    const markAllAsRead = useCallback(() => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }, []);

    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    return (
        <NotificationContext.Provider value={{
            notifications,
            unreadCount,
            addNotification,
            markAsRead,
            markAllAsRead,
            removeNotification
        }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
}
