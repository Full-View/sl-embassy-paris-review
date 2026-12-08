/**
 * Where the contact and diaspora-registration forms send submissions: a Make (make.com) custom
 * webhook that creates a card on the "SL Embassy – Paris" Trello board, list "New Requests".
 *
 * Fields sent: form, embassy, title, name, email, topic, message, phone, city, submitted_at, page.
 * The Paris registration form sends address, sl_address and sl_contact instead of city: map them in the Make scenario.
 * The URL is public by nature (it is used from the browser). Make scenario:
 * "SL Embassy website forms → Trello". The browser drops honeypot (spam-trap) submissions.
 */
export const FORMS_WEBHOOK_URL = "https://hook.eu1.make.com/s829xmms3dy79iv9fwb4833ni09h8ofb";
