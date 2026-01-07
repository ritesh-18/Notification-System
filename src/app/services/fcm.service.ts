// src/app/services/fcm.service.ts
import { Injectable, inject } from '@angular/core';
import { getMessaging, getToken, onMessage, Messaging } from '@angular/fire/messaging';
import { BehaviorSubject, Observable } from 'rxjs';

export interface NotificationPayload {
  title?: string;
  body?: string;
  icon?: string;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class FcmService {
  private messaging: Messaging = inject(Messaging);
  private currentMessage = new BehaviorSubject<NotificationPayload | null>(null);
  
  currentMessage$: Observable<NotificationPayload | null> = this.currentMessage.asObservable();

  /**
   * Request notification permission and get FCM token
   */
  async requestPermission(): Promise<string | null> {
    try {
      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        console.log('Notification permission granted.');
        return await this.getToken();
      } else {
        console.log('Notification permission denied.');
        return null;
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return null;
    }
  }

  /**
   * Get FCM registration token
   */
  async getToken(): Promise<string | null> {
    try {
      const token = await getToken(this.messaging, {
        vapidKey: '' // Replace with your VAPID key
      });
      
      if (token) {
        console.log('FCM Token:', token);
        return token;
      } else {
        console.log('No registration token available.');
        return null;
        
      }
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  }

  /**
   * Listen for foreground messages
   */
  listen(): void {
    onMessage(this.messaging, (payload) => {
      console.log('Message received in foreground:', payload);
      
      const notification: NotificationPayload = {
        title: payload.notification?.title,
        body: payload.notification?.body,
        icon: payload.notification?.icon,
        data: payload.data
      };
      
      this.currentMessage.next(notification);
      this.showNotification(notification);
    });
  }

  /**
   * Show browser notification
   */
  private showNotification(notification: NotificationPayload): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title || 'New Message', {
        body: notification.body,
        icon: notification.icon || '/assets/icons/icon-192x192.png',
        badge: '/assets/icons/badge-72x72.png',
        tag: 'fcm-notification',
        requireInteraction: false
      });
    }
  }

  /**
   * Check if notifications are supported
   */
  isNotificationSupported(): boolean {
    return 'Notification' in window && 'serviceWorker' in navigator;
  }

  /**
   * Get current notification permission status
   */
  getPermissionStatus(): NotificationPermission {
    return Notification.permission;
  }
}