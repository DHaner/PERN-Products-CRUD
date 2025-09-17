export function formatPrice(price: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

export function toBoolean(value: string): boolean {
    return value.toLowerCase() === 'true' ? true : false;
}