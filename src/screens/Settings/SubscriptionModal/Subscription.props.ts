export interface SubscriptionModalProps {
    isSubscriptionVisible: boolean;
    close: () => void;
}
export interface SubscriptionProduct {
    id: string;
    months: number;
    price: number;
}