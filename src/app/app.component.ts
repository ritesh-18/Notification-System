// src/app/app.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FcmService, NotificationPayload } from '../app/services/fcm.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="app-container">
      <header>
        <h1>FCM Angular Standalone Demo</h1>
      </header>
      
      <main>
        <div class="notification-card">
          <h2>Push Notifications</h2>
          
          <div class="status">
            <p>Permission Status: <strong>{{ permissionStatus }}</strong></p>
            <p>Notifications Supported: <strong>{{ isSupported ? 'Yes' : 'No' }}</strong></p>
          </div>
          
          <button 
            (click)="requestPermission()" 
            [disabled]="permissionStatus === 'granted'"
            class="btn-primary">
            {{ permissionStatus === 'granted' ? 'Permission Granted' : 'Enable Notifications' }}
          </button>
          
          <div *ngIf="fcmToken" class="token-display">
            <h3>FCM Token:</h3>
            <textarea readonly>{{ fcmToken }}</textarea>
            <button (click)="copyToken()" class="btn-secondary">Copy Token</button>
          </div>
          
          <div *ngIf="lastNotification" class="notification-display">
            <h3>Last Notification:</h3>
            <div class="notification-content">
              <p><strong>{{ lastNotification.title }}</strong></p>
              <p>{{ lastNotification.body }}</p>
            </div>
          </div>
        </div>
        
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    }
    
    header {
      text-align: center;
      margin-bottom: 30px;
    }
    
    h1 {
      color: #333;
      margin: 0;
    }
    
    .notification-card {
      background: white;
      border-radius: 8px;
      padding: 30px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    h2 {
      margin-top: 0;
      color: #444;
    }
    
    .status {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 4px;
      margin: 20px 0;
    }
    
    .status p {
      margin: 5px 0;
    }
    
    .btn-primary, .btn-secondary {
      padding: 12px 24px;
      font-size: 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    
    .btn-primary {
      background: #4285f4;
      color: white;
      width: 100%;
    }
    
    .btn-primary:hover:not(:disabled) {
      background: #3367d6;
    }
    
    .btn-primary:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    
    .btn-secondary {
      background: #666;
      color: white;
      margin-top: 10px;
    }
    
    .btn-secondary:hover {
      background: #555;
    }
    
    .token-display, .notification-display {
      margin-top: 25px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 4px;
    }
    
    .token-display h3, .notification-display h3 {
      margin-top: 0;
      color: #555;
      font-size: 14px;
      text-transform: uppercase;
    }
    
    textarea {
      width: 100%;
      height: 80px;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: monospace;
      font-size: 12px;
      resize: vertical;
      box-sizing: border-box;
    }
    
    .notification-content {
      background: white;
      padding: 15px;
      border-radius: 4px;
      border-left: 4px solid #4285f4;
    }
    
    .notification-content p {
      margin: 5px 0;
    }
  `]
})
export class AppComponent implements OnInit {
  private fcmService = inject(FcmService);
  
  fcmToken: string | null = null;
  permissionStatus: NotificationPermission = 'default';
  isSupported = false;
  lastNotification: NotificationPayload | null = null;

  ngOnInit(): void {
    this.isSupported = this.fcmService.isNotificationSupported();
    this.permissionStatus = this.fcmService.getPermissionStatus();
    
    if (this.isSupported) {
      // Listen for messages
      this.fcmService.listen();
      
      // Subscribe to notifications
      this.fcmService.currentMessage$.subscribe(notification => {
        if (notification) {
          this.lastNotification = notification;
        }
      });
      
      // Auto-request if already granted
      if (this.permissionStatus === 'granted') {
        this.getToken();
      }
    }
  }

  async requestPermission(): Promise<void> {
    this.fcmToken = await this.fcmService.requestPermission();
    this.permissionStatus = this.fcmService.getPermissionStatus();
  }

  private async getToken(): Promise<void> {
    if(this.fcmToken ) return; // here we need to store this token in localstorage(or in cache) and use it if already present  if not then only call getToken
    this.fcmToken = await this.fcmService.getToken();
  }

  copyToken(): void {
    if (this.fcmToken) {
      navigator.clipboard.writeText(this.fcmToken);
      alert('Token copied to clipboard!');
    }
  }
  //add localstorage token
}