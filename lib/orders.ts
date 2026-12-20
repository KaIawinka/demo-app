// EXAMPLE CONTENT: the data model of the app.
export const statuses = { new: "Новый", work: "В работе", done: "Готов" };
export type Status = keyof typeof statuses;

export type Order = { id: string; client: string; item: string; price: number; due: string; status: Status };

export const seed: Order[] = [
  { id: "1", client: "Анна Лебедева", item: "Полка из дуба", price: 18500, due: "2026-12-28", status: "work" },
  { id: "2", client: "Игорь Сафин", item: "Стол обеденный", price: 64000, due: "2027-01-19", status: "new" },
  { id: "3", client: "Мария Ким", item: "Рама для зеркала", price: 9200, due: "2026-12-23", status: "done" },
  { id: "4", client: "Павел Орлов", item: "Табурет, 4 штуки", price: 22000, due: "2027-01-12", status: "work" },
];

export const money = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });
export const day = (iso: string) =>
  new Date(`${iso}T00:00`).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
