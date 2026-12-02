/**
 * Where the contact and diaspora-registration forms send submissions: a Make (make.com) custom
 * webhook that creates a card on the "SL Embassy – Paris" Trello board, list "New Requests".
 *
 * Fields sent: form, embassy, title, name, email, topic, message, phone, city, submitted_at, page.
 * The URL is public by nature (it is used from the browser); the Make scenario drops empty or
 * malformed submissions. Leave empty to make both forms show their error message.
 */
export const FORMS_WEBHOOK_URL = "";
