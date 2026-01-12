export const cartItems = [
  { id: 1, name: "Notebook", price: 10, qty: 2 },
  { id: 2, name: "Pencil", price: 5, qty: 3 },
  { id: 3, name: "Eraser", price: 2, qty: 4 }
];

export const faqItems = [
  { id: 1, question: "What is React?", answer: "A UI library for building interfaces." },
  { id: 2, question: "Why hooks?", answer: "They reuse logic without classes." },
  { id: 3, question: "What is state?", answer: "Data that changes over time." }
];

export const searchItems = [
  "Cairo",
  "Alexandria",
  "Giza",
  "Luxor",
  "Aswan",
  "Suez",
  "Mansoura"
];

export const productList = [
  { id: 1, name: "Apricot Jam", price: 12, active: true },
  { id: 2, name: "Basil Tea", price: 8, active: false },
  { id: 3, name: "Cedar Soap", price: 14, active: true },
  { id: 4, name: "Date Cookies", price: 9, active: true },
  { id: 5, name: "Earl Grey", price: 7, active: false }
];

export const initialProfile = {
  name: "Ali",
  email: "ali@example.com",
  city: "Cairo"
};

export const dragItems = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Beta" },
  { id: "c", label: "Gamma" },
  { id: "d", label: "Delta" }
];

export const paginatedItems = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  label: `Item ${i + 1}`
}));

export const memoItems = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  label: `Row ${i + 1}`
}));
