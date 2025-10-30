import type { NotificationType } from "../Enums";

export type NotificationMsg = {
    Type: NotificationType;
    Title: string;
    Message: string;
};