import dayjs from "dayjs"

export function formatDate(dateString, locale = "en-US") {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "2-digit",
    });
}

export function formatCurrency(value, locale = "en-US", currency = "USD") {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 0
    }).format(value)
}