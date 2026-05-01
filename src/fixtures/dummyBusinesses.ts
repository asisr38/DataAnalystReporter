import type { BusinessDataset } from "../types";

const cafeTransactions = [
  ["cafe-001", "2026-04-01T07:20:00", "latte", "Vanilla Latte", "Coffee", 18, 5.25, 1.4, "card"],
  ["cafe-002", "2026-04-01T08:10:00", "croissant", "Butter Croissant", "Pastry", 12, 3.75, 1.1, "card"],
  ["cafe-003", "2026-04-02T12:30:00", "sandwich", "Turkey Sandwich", "Lunch", 9, 9.5, 3.4, "card"],
  ["cafe-004", "2026-04-03T15:40:00", "smoothie", "Berry Smoothie", "Cold Drinks", 5, 6.25, 2.2, "online"],
  ["cafe-005", "2026-04-04T07:50:00", "latte", "Vanilla Latte", "Coffee", 22, 5.25, 1.4, "card"],
  ["cafe-006", "2026-04-05T09:20:00", "muffin", "Blueberry Muffin", "Pastry", 14, 3.5, 1, "cash"],
  ["cafe-007", "2026-04-06T13:15:00", "salad", "Chicken Salad", "Lunch", 7, 10.25, 3.8, "card"],
  ["cafe-008", "2026-04-07T08:35:00", "cold-brew", "Cold Brew", "Coffee", 16, 4.75, 1.2, "card"],
  ["cafe-009", "2026-04-08T16:10:00", "cookie", "Chocolate Cookie", "Pastry", 4, 2.75, 0.8, "cash"],
  ["cafe-010", "2026-04-09T07:45:00", "latte", "Vanilla Latte", "Coffee", 26, 5.25, 1.4, "card"],
  ["cafe-011", "2026-04-10T11:50:00", "sandwich", "Turkey Sandwich", "Lunch", 11, 9.5, 3.4, "online"],
  ["cafe-012", "2026-04-11T08:05:00", "croissant", "Butter Croissant", "Pastry", 18, 3.75, 1.1, "card"],
  ["cafe-013", "2026-04-12T14:25:00", "smoothie", "Berry Smoothie", "Cold Drinks", 6, 6.25, 2.2, "card"],
  ["cafe-014", "2026-04-13T07:25:00", "latte", "Vanilla Latte", "Coffee", 24, 5.25, 1.4, "card"],
  ["cafe-015", "2026-04-14T09:10:00", "muffin", "Blueberry Muffin", "Pastry", 15, 3.5, 1, "cash"],
] as const;

const groceryTransactions = [
  ["grocery-001", "2026-04-01T10:15:00", "milk", "Organic Milk", "Dairy", 34, 4.99, 3.1, "card"],
  ["grocery-002", "2026-04-01T17:45:00", "eggs", "Free Range Eggs", "Dairy", 28, 5.49, 3.4, "card"],
  ["grocery-003", "2026-04-02T12:20:00", "bananas", "Bananas", "Produce", 45, 0.69, 0.35, "cash"],
  ["grocery-004", "2026-04-03T18:30:00", "chicken", "Chicken Breast", "Meat", 18, 8.99, 5.7, "card"],
  ["grocery-005", "2026-04-04T09:10:00", "bread", "Sourdough Bread", "Bakery", 21, 5.25, 2.1, "card"],
  ["grocery-006", "2026-04-05T16:40:00", "chips", "Kettle Chips", "Snacks", 16, 3.99, 1.7, "cash"],
  ["grocery-007", "2026-04-06T11:05:00", "apples", "Honeycrisp Apples", "Produce", 30, 1.79, 0.9, "card"],
  ["grocery-008", "2026-04-07T19:15:00", "ice-cream", "Vanilla Ice Cream", "Frozen", 9, 6.99, 3.9, "card"],
  ["grocery-009", "2026-04-08T08:55:00", "coffee", "Ground Coffee", "Pantry", 13, 11.99, 6.5, "online"],
  ["grocery-010", "2026-04-09T17:20:00", "chicken", "Chicken Breast", "Meat", 22, 8.99, 5.7, "card"],
  ["grocery-011", "2026-04-10T13:30:00", "bananas", "Bananas", "Produce", 51, 0.69, 0.35, "cash"],
  ["grocery-012", "2026-04-11T10:40:00", "milk", "Organic Milk", "Dairy", 39, 4.99, 3.1, "card"],
  ["grocery-013", "2026-04-12T15:25:00", "detergent", "Laundry Detergent", "Household", 4, 13.99, 8.4, "card"],
  ["grocery-014", "2026-04-13T18:05:00", "eggs", "Free Range Eggs", "Dairy", 31, 5.49, 3.4, "card"],
  ["grocery-015", "2026-04-14T12:50:00", "bread", "Sourdough Bread", "Bakery", 19, 5.25, 2.1, "cash"],
] as const;

const restaurantTransactions = [
  ["restaurant-001", "2026-04-01T12:05:00", "burger", "Classic Burger", "Entree", 17, 14.5, 5.6, "card"],
  ["restaurant-002", "2026-04-01T19:20:00", "salmon", "Grilled Salmon", "Entree", 8, 22, 10.5, "card"],
  ["restaurant-003", "2026-04-02T18:40:00", "tacos", "Chicken Tacos", "Entree", 21, 13.75, 4.8, "delivery-app"],
  ["restaurant-004", "2026-04-03T20:10:00", "wings", "Spicy Wings", "Appetizer", 14, 11.25, 3.9, "card"],
  ["restaurant-005", "2026-04-04T12:30:00", "salad", "House Salad", "Lunch", 9, 10.5, 3.2, "cash"],
  ["restaurant-006", "2026-04-05T19:50:00", "pasta", "Creamy Pasta", "Entree", 16, 16.25, 5.9, "card"],
  ["restaurant-007", "2026-04-06T21:15:00", "dessert", "Chocolate Cake", "Dessert", 5, 8.5, 2.4, "card"],
  ["restaurant-008", "2026-04-07T18:05:00", "tacos", "Chicken Tacos", "Entree", 24, 13.75, 4.8, "delivery-app"],
  ["restaurant-009", "2026-04-08T12:15:00", "burger", "Classic Burger", "Entree", 15, 14.5, 5.6, "card"],
  ["restaurant-010", "2026-04-09T20:35:00", "salmon", "Grilled Salmon", "Entree", 6, 22, 10.5, "card"],
  ["restaurant-011", "2026-04-10T18:25:00", "wings", "Spicy Wings", "Appetizer", 18, 11.25, 3.9, "cash"],
  ["restaurant-012", "2026-04-11T19:05:00", "pasta", "Creamy Pasta", "Entree", 19, 16.25, 5.9, "card"],
  ["restaurant-013", "2026-04-12T13:00:00", "salad", "House Salad", "Lunch", 7, 10.5, 3.2, "card"],
  ["restaurant-014", "2026-04-13T18:45:00", "tacos", "Chicken Tacos", "Entree", 28, 13.75, 4.8, "delivery-app"],
  ["restaurant-015", "2026-04-14T21:30:00", "dessert", "Chocolate Cake", "Dessert", 4, 8.5, 2.4, "card"],
] as const;

const toTransactions = (rows: readonly (readonly [string, string, string, string, string, number, number, number, "cash" | "card" | "delivery-app" | "online"])[]) =>
  rows.map(([id, soldAt, itemId, itemName, category, quantity, unitPrice, unitCost, paymentMethod]) => ({
    id,
    soldAt,
    itemId,
    itemName,
    category,
    quantity,
    unitPrice,
    unitCost,
    paymentMethod,
  }));

export const businesses: BusinessDataset[] = [
  {
    id: "cafe",
    name: "Neighborhood Cafe",
    description: "Morning-heavy cafe with coffee, pastries, and light lunch items.",
    currency: "USD",
    transactions: toTransactions(cafeTransactions),
    expenses: [
      { id: "cafe-exp-001", paidAt: "2026-04-01", category: "Ingredients", description: "Coffee beans and dairy", amount: 640 },
      { id: "cafe-exp-002", paidAt: "2026-04-04", category: "Labor", description: "Part-time barista payroll", amount: 1220 },
      { id: "cafe-exp-003", paidAt: "2026-04-08", category: "Rent", description: "Monthly rent allocation", amount: 2100 },
      { id: "cafe-exp-004", paidAt: "2026-04-12", category: "Marketing", description: "Local flyer campaign", amount: 180 },
    ],
    inventory: [
      { itemId: "latte", itemName: "Vanilla Latte", category: "Coffee", currentStock: 42, reorderPoint: 35, daysSinceLastSale: 0 },
      { itemId: "croissant", itemName: "Butter Croissant", category: "Pastry", currentStock: 9, reorderPoint: 12, daysSinceLastSale: 2 },
      { itemId: "cookie", itemName: "Chocolate Cookie", category: "Pastry", currentStock: 48, reorderPoint: 18, daysSinceLastSale: 6 },
      { itemId: "smoothie", itemName: "Berry Smoothie", category: "Cold Drinks", currentStock: 13, reorderPoint: 10, daysSinceLastSale: 1 },
    ],
  },
  {
    id: "grocery",
    name: "Corner Grocery",
    description: "Independent neighborhood grocery with produce, dairy, pantry, and household basics.",
    currency: "USD",
    transactions: toTransactions(groceryTransactions),
    expenses: [
      { id: "grocery-exp-001", paidAt: "2026-04-02", category: "Wholesale", description: "Produce and dairy restock", amount: 1840 },
      { id: "grocery-exp-002", paidAt: "2026-04-06", category: "Labor", description: "Cashier and stocking shifts", amount: 2480 },
      { id: "grocery-exp-003", paidAt: "2026-04-09", category: "Utilities", description: "Refrigeration and electricity", amount: 760 },
      { id: "grocery-exp-004", paidAt: "2026-04-13", category: "Rent", description: "Monthly rent allocation", amount: 3200 },
    ],
    inventory: [
      { itemId: "milk", itemName: "Organic Milk", category: "Dairy", currentStock: 18, reorderPoint: 24, daysSinceLastSale: 0 },
      { itemId: "bananas", itemName: "Bananas", category: "Produce", currentStock: 34, reorderPoint: 40, daysSinceLastSale: 0 },
      { itemId: "detergent", itemName: "Laundry Detergent", category: "Household", currentStock: 31, reorderPoint: 12, daysSinceLastSale: 7 },
      { itemId: "ice-cream", itemName: "Vanilla Ice Cream", category: "Frozen", currentStock: 8, reorderPoint: 10, daysSinceLastSale: 4 },
    ],
  },
  {
    id: "restaurant",
    name: "Main Street Grill",
    description: "Casual restaurant with lunch and dinner demand plus delivery-app orders.",
    currency: "USD",
    transactions: toTransactions(restaurantTransactions),
    expenses: [
      { id: "restaurant-exp-001", paidAt: "2026-04-01", category: "Food Cost", description: "Meat, seafood, produce", amount: 1780 },
      { id: "restaurant-exp-002", paidAt: "2026-04-05", category: "Labor", description: "Kitchen and front-of-house shifts", amount: 3920 },
      { id: "restaurant-exp-003", paidAt: "2026-04-08", category: "Delivery Fees", description: "Delivery-app commission", amount: 540 },
      { id: "restaurant-exp-004", paidAt: "2026-04-12", category: "Rent", description: "Monthly rent allocation", amount: 4100 },
    ],
    inventory: [
      { itemId: "tacos", itemName: "Chicken Tacos", category: "Entree", currentStock: 16, reorderPoint: 20, daysSinceLastSale: 0 },
      { itemId: "salmon", itemName: "Grilled Salmon", category: "Entree", currentStock: 6, reorderPoint: 8, daysSinceLastSale: 5 },
      { itemId: "dessert", itemName: "Chocolate Cake", category: "Dessert", currentStock: 22, reorderPoint: 8, daysSinceLastSale: 3 },
      { itemId: "wings", itemName: "Spicy Wings", category: "Appetizer", currentStock: 13, reorderPoint: 12, daysSinceLastSale: 1 },
    ],
  },
];
