import { useState, useEffect, useRef } from 'react';
import * as signalR from '@microsoft/signalr';
import type { NotificationMsg } from '../../../config/Types/NotificationTypes';

export const useSignalR = (url: string, token: string | null) => {
  const [connection, setConnection] = useState<signalR.HubConnection | null>(null);
  const [notifications, setNotifications] = useState<NotificationMsg[]>([]);
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  useEffect(() => {
    if (!token) {
      if (connectionRef.current) {
        connectionRef.current.stop().catch(console.error);
        connectionRef.current = null;
        setConnection(null);
      }
      return;
    }

    const createConnection = () => {
      return new signalR.HubConnectionBuilder()
        .withUrl(url, {
          accessTokenFactory: () => token,
          skipNegotiation: true,
          transport: signalR.HttpTransportType.WebSockets
        })
        .withAutomaticReconnect({
          nextRetryDelayInMilliseconds: retryContext => {
            if (retryContext.elapsedMilliseconds < 120000) { 
              return Math.min(1000 * Math.pow(2, retryContext.previousRetryCount), 10000);
            }
            return null;
          }
        })
        .configureLogging(signalR.LogLevel.Warning)
        .build();
    };

    const startConnection = async () => {
      try {
        // Close existing connection
        if (connectionRef.current) {
          await connectionRef.current.stop();
        }

        const newConnection = createConnection();
        connectionRef.current = newConnection;

        // Setup event handlers
        newConnection.on("ReceiveNotification", (message: string) => {
          const notification: NotificationMsg = JSON.parse(message);
          setNotifications(prev => [...prev, notification]);
        });

        newConnection.onclose(() => {
          console.log('SignalR connection closed');
          setConnection(null);
        });

        newConnection.onreconnecting(() => {
          console.log('SignalR reconnecting...');
        });

        newConnection.onreconnected(() => {
          console.log('SignalR reconnected');
        });

        await newConnection.start();
        setConnection(newConnection);
      } catch (err) {
        console.error('Error starting SignalR connection:', err);
        // Retry after 3 seconds
        setTimeout(startConnection, 3000);
      }
    };

    startConnection();

    return () => {
      if (connectionRef.current) {
        connectionRef.current.stop().catch(err => 
          console.error('Error stopping SignalR connection:', err)
        );
        connectionRef.current = null;
        setConnection(null);
      }
    };
  }, [url, token]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  return { 
    connection, 
    notifications, 
    clearNotifications 
  };
};