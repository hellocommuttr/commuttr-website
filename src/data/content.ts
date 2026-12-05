export const APP_LINKS = {
  web: "https://app.commuttr.co.za",
} as const

export const ENDPOINTS = {
  /** Google Apps Script Web App endpoint backing the partner contact form. */
  contact:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string) ||
    "https://script.google.com/macros/s/AKfycbwnmCI2y-C4rqkGtKYSEvbjZ7C7N8aoKK6Wi_TIEACebHbZaRpLXSKalH9co8b4oIgguQ/exec",
} as const

export const CONTACT = {
  email: "hello@commuttr.co.za",
  hq: "South Africa",
  formEndpoint: ENDPOINTS.contact,
} as const
