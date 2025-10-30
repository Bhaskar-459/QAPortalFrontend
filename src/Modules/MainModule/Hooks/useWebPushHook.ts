import { useCallback } from 'react';
import { 
  useGetVapidPublicKeyQuery, 
  useSubscribeUserMutation,
} from '../../WebPushApi';


export const useWebPush = (userId: string) => {
  const { data: publicKeyObj } = useGetVapidPublicKeyQuery();
  const [subscribeUser] = useSubscribeUserMutation();


  const publicKey = publicKeyObj?.publicKey;

  const initializeWebPush = useCallback(async () => {
    if (!publicKey) {
      console.log('Waiting for public key...');
      return;
    }


    if (!userId) {
      console.log('User ID is required');
      return;
    }

    // Check browser support
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      console.log('Web Push not supported');
      return;
    }


    try {
      // Register service worker
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });


      // Request notification permission
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.log('Notification permission denied');
        return;
      }

      // Subscribe to push notifications
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)  as BufferSource,
      });

      // Send subscription to backend
      const p256dhKey = subscription.getKey('p256dh');
      const authKey = subscription.getKey('auth');

      await subscribeUser({
        userId: userId,
        subscription: {
          endpoint: subscription.endpoint,
          expirationTime: null,
          keys: {
            p256dh: p256dhKey ? arrayBufferToBase64(p256dhKey) : '',
            auth: authKey ? arrayBufferToBase64(authKey) : ''
          }
        }
      }).unwrap();

    } catch (error) {
      console.error('Failed to subscribe to push notifications:', error);
    }
  }, [publicKey, userId, subscribeUser]);

  return { 
    initializeWebPush
  };
};

// Helper function to convert base64 string to Uint8Array
const urlBase64ToUint8Array = (base64String: string): Uint8Array => {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }

  return outputArray;
};

// Helper function to convert ArrayBuffer to base64
const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const uint8Array = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < uint8Array.byteLength; i++) {
    binary += String.fromCharCode(uint8Array[i]);
  }
  return btoa(binary);
};