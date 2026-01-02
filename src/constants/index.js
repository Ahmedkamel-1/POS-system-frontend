import butterChicken from "../assets/images/butter-chicken-4.jpg";
import palakPaneer from "../assets/images/Saag-Paneer-1.jpg";
import biryani from "../assets/images/hyderabadibiryani.jpg";
import masalaDosa from "../assets/images/masala-dosa.jpg";
import choleBhature from "../assets/images/chole-bhature.jpg";
import rajmaChawal from "../assets/images/rajma-chawal-1.jpg";
import paneerTikka from "../assets/images/paneer-tika.webp";
import gulabJamun from "../assets/images/gulab-jamun.webp";
import pooriSabji from "../assets/images/poori-sabji.webp";
import roganJosh from "../assets/images/rogan-josh.jpg";

export const popularDishes = [
  {
    id: 1,
    image: butterChicken,
    name: "Butter Chicken",
    numberOfOrders: 250,
  },
  {
    id: 2,
    image: palakPaneer,
    name: "palak Paneer",
    numberOfOrders: 300,
  },
  {
    id: 3,
    image: biryani,
    name: "biryani",
    numberOfOrders: 220,
  },
  {
    id: 4,
    image: masalaDosa,
    name: "masala Dosa",
    numberOfOrders: 250,
  },
  {
    id: 5,
    image: choleBhature,
    name: "Cholo Bhaturre",
    numberOfOrders: 270,
  },
  {
    id: 6,
    image: rajmaChawal,
    name: "Rajma Chawal",
    numberOfOrders: 180,
  },
  {
    id: 7,
    image: paneerTikka,
    name: "Paneer Tikka",
    numberOfOrders: 210,
  },
  {
    id: 8,
    image: gulabJamun,
    name: "Gulab Jaman",
    numberOfOrders: 310,
  },
  {
    id: 9,
    image: pooriSabji,
    name: "Poor Sabij",
    numberOfOrders: 140,
  },
  {
    id: 10,
    image: roganJosh,
    name: "Rojan Josh",
    numberOfOrders: 160,
  },
];

export const tables = [
  { id: 1, name: "Table 1", status: "Booked", initial: "Am" },
  { id: 2, name: "Table 2", status: "Available", initial: "MB" },
  { id: 3, name: "Table 3", status: "Booked", initial: "JS" },
  { id: 4, name: "Table 4", status: "Available", initial: "HR" },
  { id: 5, name: "Table 5", status: "Booked", initial: "PL" },
  { id: 6, name: "Table 6", status: "Available", initial: "RT" },
  { id: 7, name: "Table 7", status: "Booked", initial: "LC" },
  { id: 8, name: "Table 8", status: "Available", initial: "DP" },
  { id: 9, name: "Table 9", status: "Booked", initial: "NK" },
  { id: 10, name: "Table 10", status: "Available", initial: "SB" },
  { id: 11, name: "Table 11", status: "Available", initial: "QN" },
  { id: 12, name: "Table 12", status: "Available", initial: "TW" },
  { id: 13, name: "Table 13", status: "Available", initial: "EK" },
  { id: 14, name: "Table 14", status: "Available", initial: "GT" },
  { id: 15, name: "Table 15", status: "Available", initial: "JS" },
];
export const Drinks = [];
export const Pizzas = [];
export const desserts = [];
export const beverages = [];
export const soups = [];
export const mainCourse = [];
export const startersItem = [];
export const salads = [
  { id: 1, name: "caesar salad", price: 12, category: "Vegeterian" },
  { id: 2, name: "Greek Salad", price: 10, category: "Vegeterian" },
  { id: 3, name: "Fruit salad", price: 11, category: "Vegeterian" },
  { id: 4, name: "caesar salad", price: 12, category: "Vegeterian" },
  { id: 5, name: "caesar salad", price: 12, category: "Vegeterian" },
  { id: 6, name: "caesar salad", price: 12, category: "Vegeterian" },
];

export const menus = [
  {
    id: 1,
    name: "starters",
    bgColor: "#b73e3e",
    icon: "🍻",
    items: startersItem,
  },
  {
    id: 2,
    name: "Main Course",
    bgColor: "#b73e3e",
    icon: "🍕",
    items: mainCourse,
  },
  {
    id: 3,
    name: "Beverages",
    bgColor: "#285430",
    icon: "🧃",
    items: beverages,
  },
  { id: 4, name: "Soups", bgColor: "#b73e3e", icon: "🍽️", items: soups },
  { id: 5, name: "Desserts", bgColor: "#5b45b0", icon: "🍫", items: desserts },
  { id: 6, name: "Pizzas", bgColor: "#7f167f", icon: "🍕", items: Pizzas },
  { id: 7, name: "Drinks", bgColor: "#735f32", icon: "🍹", items: Drinks },
  { id: 8, name: "Salads", bgColor: "#1d2569", icon: "🥗", items: salads },
];

export const orders = [
  {
    id: "100",
    customer: "Ahmed Kamel",
    status: "in Progress",
    dateTime: "January 18, 2025 09:00 PM",
    items: 3,
    tableNo: 5,
    total: 120.0,
  },
  {
    id: "101",
    customer: "Ahmed Ezzat",
    status: "Ready",
    dateTime: "January 18, 2025 09:00 PM",
    items: 3,
    tableNo: 5,
    total: 120.0,
  },
  {
    id: "102",
    customer: "Ahmed Afifi",
    status: "in Progress",
    dateTime: "January 18, 2025 09:00 PM",
    items: 3,
    tableNo: 5,
    total: 120.0,
  },
  {
    id: "103",
    customer: "Ahmed Moselhy",
    status: "Ready",
    dateTime: "January 18, 2025 09:00 PM",
    items: 3,
    tableNo: 5,
    total: 120.0,
  },
  {
    id: "104",
    customer: "Ahmed Ezzat Kamel",
    status: "in Progress",
    dateTime: "January 18, 2025 09:00 PM",
    items: 3,
    tableNo: 5,
    total: 120.0,
  },
];

export const metricsData = [
  {
    title: "Revenue",
    value: "$ 50,846.90",
    percentage: "12%",
    color: "#2563eb",
    isincrease: false,
  },
  {
    title: "Outbound Clicks",
    value: "10,342",
    percentage: "16%",
    color: "#22c55e",
    isincrease: true,
  },
  {
    title: "Total Customer",
    value: "19,720",
    percentage: "10%",
    color: "#facc15",
    isincrease: true,
  },
  {
    title: "Event Count",
    value: "20,000",
    percentage: "10%",
    color: "#ef4444",
    isincrease: false,
  },
];

export const itemsData = [
  {
    title: "Total Categories",
    value: "8",
    percentage: "12%",
    color: "#7c3aed",
    isincrease: true,
  },
  {
    title: "Total Dishes",
    value: "50",
    percentage: "12%",
    color: "#166534",
    isincrease: true,
  },
  {
    title: "Active Orders",
    value: "12",
    percentage: "12%",
    color: "#a16207",
    isincrease: true,
  },
  {
    title: "Total Tables",
    value: "10",
    percentage: "12%",
    color: "#9333ea",
    isincrease: true,
  },
];
