export type CreatePaymentIntent = {
    currency: string
    amount: string
    applePayEnabled?: boolean
    googlePayEnabled?: boolean
}

export type CreatePaymentIntentResponse = {
    paymentIntent: string
    ephemeralKey?: string
    customer?: string
    publishableKey?: string
}
