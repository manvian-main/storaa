// Seeds stores and products. Run with: npm run seed
import { readFileSync } from "fs";
import mongoose from "mongoose";

const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const MONGODB_URI = env.match(/^MONGODB_URI=(.+)$/m)?.[1]?.trim();
if (!MONGODB_URI) throw new Error("MONGODB_URI not found in .env.local");

await mongoose.connect(MONGODB_URI);

const Store = mongoose.model(
  "Store",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Product = mongoose.model(
  "Product",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Order = mongoose.model(
  "Order",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);
const Payout = mongoose.model(
  "Payout",
  new mongoose.Schema({}, { strict: false, timestamps: true })
);

await Store.deleteMany({});
await Product.deleteMany({});
await Order.deleteMany({});
await Payout.deleteMany({});

const demoStores = [
  { name: "FreshMart Grocery", category: "Groceries", emoji: "🛒", color: "#e8f5e9", rating: 4.8, distanceKm: 0.8, isOpen: true, hoursLabel: "Open -  Closes at 10 PM", owner: "Rohan Mehta", address: "Gandhi chowk, ABC Road, Chennai, Tamilnadu - 434001", shortAddress: "ABC Road, Chennai - 434001", phone: "9478567893", email: "Rohan@gmail.com", website: "https://freshmart.example.com", featured: true, reviewCount: 32 },
  { name: "ElectroHub", category: "Electronics", emoji: "🔌", color: "#e3f2fd", rating: 4.7, distanceKm: 2.8, isOpen: false, hoursLabel: "Closed -  Opens at 10 AM", owner: "Vikram Rao", address: "12, Anna Salai, Chennai, Tamilnadu - 600002", shortAddress: "Anna Salai, Chennai - 600002", phone: "9812345670", email: "electrohub@gmail.com", website: "https://electrohub.example.com", featured: true, reviewCount: 21 },
  { name: "StyleWear", category: "Fashion", emoji: "👗", color: "#fff3e0", rating: 4.7, distanceKm: 3.0, isOpen: false, hoursLabel: "Closed - Opens at 10.30 AM", owner: "Meera Nair", address: "45, T. Nagar, Chennai, Tamilnadu - 600017", shortAddress: "T. Nagar, Chennai - 600017", phone: "9922334455", email: "stylewear@gmail.com", website: "https://stylewear.example.com", featured: true, reviewCount: 18 },
  { name: "SnackZone", category: "Snacks & Beverages", emoji: "🍿", color: "#fff8e1", rating: 4.8, distanceKm: 0.5, isOpen: true, hoursLabel: "Open -  Closes 10 PM", owner: "Arjun Iyer", address: "3, Usman Rd, Chennai, Tamilnadu - 600017", shortAddress: "Usman Rd, Chennai - 600017", phone: "9765432109", email: "snackzone@gmail.com", website: "https://snackzone.example.com", featured: true, reviewCount: 27 },
  { name: "Green Basket", category: "Fruits & Vegetables", emoji: "🥦", color: "#e8f5e9", rating: 4.6, distanceKm: 1.2, isOpen: true, hoursLabel: "Open -  Closes 10 PM", owner: "Lakshmi Devi", address: "8, Bazullah Rd, Chennai, Tamilnadu - 600017", shortAddress: "Bazullah Rd, Chennai - 600017", phone: "9345678120", email: "greenbasket@gmail.com", website: "https://greenbasket.example.com", featured: true, reviewCount: 14 },
  { name: "Ghar Sansar", category: "Home Essentials", emoji: "🏠", color: "#f3e5f5", rating: 4.5, distanceKm: 1.2, isOpen: true, hoursLabel: "Open -  Closes 9 PM", owner: "Suresh Kumar", address: "21, G.N. Chetty Rd, Chennai, Tamilnadu - 600006", shortAddress: "G.N. Chetty Rd, Chennai - 600006", phone: "9123456780", email: "gharsansar@gmail.com", website: "https://gharsansar.example.com", featured: false, reviewCount: 11 },
  { name: "Ashok Kirana", category: "Groceries", emoji: "🏪", color: "#fbe9e7", rating: 4.4, distanceKm: 0.8, isOpen: true, hoursLabel: "Open -  Closes at 10 PM", owner: "Ashok Patel", address: "5, Pantheon Rd, Chennai, Tamilnadu - 600008", shortAddress: "Pantheon Rd, Chennai - 600008", phone: "9098765432", email: "ashokkirana@gmail.com", website: "", featured: false, reviewCount: 9 },
  { name: "Durga Store", category: "Groceries", emoji: "🛍️", color: "#ede7f6", rating: 4.3, distanceKm: 2.8, isOpen: false, hoursLabel: "Closed -  Opens at 10 AM", owner: "Durga Prasad", address: "17, EVR Periyar Salai, Chennai - 600010", shortAddress: "EVR Periyar Salai, Chennai", phone: "9876501234", email: "durgastore@gmail.com", website: "", featured: false, reviewCount: 7 },
];

const stores = await Store.insertMany(
  demoStores.map((s, i) => ({
    ...s,
    status: "approved",
    ownerContact: s.phone,
    bankName: "ABC Bank",
    accountHolderName: s.owner,
    bankAccountNumber: `50100${(1000000 + i).toString().slice(-7)}`,
    bankIfsc: `ABCB000${1000 + i}`,
  }))
);

const byName = Object.fromEntries(stores.map((s) => [s.name, s._id]));

await Product.insertMany([
  // FreshMart Grocery
  { storeId: byName["FreshMart Grocery"], name: "Amul Milk", category: "Dairy & Eggs", emoji: "🥛", price: 62, unit: "Liter", rating: 4.8, reviewCount: 120 },
  { storeId: byName["FreshMart Grocery"], name: "Corn Flacks", category: "Groceries", emoji: "🥣", price: 30, unit: "Kg", rating: 4.8, reviewCount: 44 },
  { storeId: byName["FreshMart Grocery"], name: "Jaggery Powder", category: "Groceries", emoji: "🟤", price: 249, unit: "Kg", rating: 4.8, reviewCount: 31 },
  { storeId: byName["FreshMart Grocery"], name: "Peanut Butter", category: "Groceries", emoji: "🥜", price: 110, unit: "300g", rating: 4.8, reviewCount: 52 },
  { storeId: byName["FreshMart Grocery"], name: "Sunflower Oil", category: "Groceries", emoji: "🌻", price: 195, unit: "Liter", rating: 4.8, reviewCount: 63 },
  { storeId: byName["FreshMart Grocery"], name: "Basamati Rice", category: "Groceries", emoji: "🍚", price: 135, unit: "Kg", rating: 4.8, reviewCount: 40 },
  // Other grocery stores
  { storeId: byName["Ashok Kirana"], name: "Sunflower Oil", category: "Groceries", emoji: "🌻", price: 200, unit: "Liter", rating: 4.5, reviewCount: 12 },
  { storeId: byName["Durga Store"], name: "Soybeans", category: "Groceries", emoji: "🫘", price: 20, unit: "500g", rating: 4.4, reviewCount: 8 },
  { storeId: byName["FreshMart Grocery"], name: "Whole wheat Flour", category: "Groceries", emoji: "🌾", price: 30, unit: "Kg", rating: 4.6, reviewCount: 19 },
  { storeId: byName["Ashok Kirana"], name: "Basamati Rice", category: "Groceries", emoji: "🍚", price: 200, unit: "Kg", rating: 4.5, reviewCount: 15 },
  { storeId: byName["Green Basket"], name: "Jaggery Powder", category: "Groceries", emoji: "🟤", price: 150, unit: "Kg", rating: 4.4, reviewCount: 10 },
  { storeId: byName["Ashok Kirana"], name: "Peanut Butter", category: "Groceries", emoji: "🥜", price: 80, unit: "300g", rating: 4.4, reviewCount: 9 },
  { storeId: byName["Durga Store"], name: "Poha", category: "Groceries", emoji: "🍛", price: 80, unit: "Kg", rating: 4.3, reviewCount: 6 },
  { storeId: byName["Durga Store"], name: "Rava (Suji)", category: "Groceries", emoji: "🥣", price: 80, unit: "Kg", rating: 4.3, reviewCount: 5 },
  { storeId: byName["Ashok Kirana"], name: "Moong Dal", category: "Groceries", emoji: "🫛", price: 80, unit: "Kg", rating: 4.5, reviewCount: 11 },
  { storeId: byName["Green Basket"], name: "Corn Flacks", category: "Groceries", emoji: "🥣", price: 60, unit: "Kg", rating: 4.4, reviewCount: 7 },
  // Fruits & Vegetables
  { storeId: byName["Green Basket"], name: "Fresh Tomatoes", category: "Fruits & Vegetables", emoji: "🍅", price: 40, unit: "Kg", rating: 4.6, reviewCount: 22 },
  { storeId: byName["Green Basket"], name: "Bananas", category: "Fruits & Vegetables", emoji: "🍌", price: 55, unit: "Dozen", rating: 4.7, reviewCount: 18 },
  { storeId: byName["Green Basket"], name: "Spinach Bunch", category: "Fruits & Vegetables", emoji: "🥬", price: 25, unit: "Bunch", rating: 4.5, reviewCount: 9 },
  // Electronics
  { storeId: byName["ElectroHub"], name: "Bluetooth Speaker", category: "Electronics", emoji: "🔊", price: 1499, unit: "Piece", rating: 4.7, reviewCount: 35 },
  { storeId: byName["ElectroHub"], name: "Wireless Mouse", category: "Electronics", emoji: "🖱️", price: 649, unit: "Piece", rating: 4.6, reviewCount: 27 },
  { storeId: byName["ElectroHub"], name: "USB-C Charger", category: "Electronics", emoji: "🔌", price: 899, unit: "Piece", rating: 4.7, reviewCount: 31 },
  // Snacks & Beverages
  { storeId: byName["SnackZone"], name: "Potato Chips", category: "Snacks", emoji: "🥔", price: 20, unit: "Pack", rating: 4.8, reviewCount: 41 },
  { storeId: byName["SnackZone"], name: "Cold Coffee", category: "Beverages", emoji: "🧋", price: 60, unit: "Bottle", rating: 4.6, reviewCount: 12 },
  { storeId: byName["SnackZone"], name: "Salted Peanuts", category: "Snacks", emoji: "🥜", price: 35, unit: "Pack", rating: 4.5, reviewCount: 16 },
  // Fashion
  { storeId: byName["StyleWear"], name: "Cotton T-Shirt", category: "Fashion", emoji: "👕", price: 499, unit: "Piece", rating: 4.7, reviewCount: 23 },
  { storeId: byName["StyleWear"], name: "Denim Jeans", category: "Fashion", emoji: "👖", price: 1299, unit: "Piece", rating: 4.6, reviewCount: 17 },
  // Home Essentials (Ghar Sansar — used in "Suggested For You")
  { storeId: byName["Ghar Sansar"], name: "Milton Thermosteel Water Bottle", category: "Home Essentials", emoji: "🍾", price: 499, unit: "1 pcs", rating: 4.6, reviewCount: 14 },
  { storeId: byName["Ghar Sansar"], name: "Storage Container Set", category: "Home Essentials", emoji: "🫙", price: 899, unit: "6 pcs", rating: 4.5, reviewCount: 10 },
  { storeId: byName["Ghar Sansar"], name: "Anti Slip Entrance Door Mat", category: "Home Essentials", emoji: "🚪", price: 349, unit: "2 pcs", rating: 4.4, reviewCount: 8 },
  { storeId: byName["Ghar Sansar"], name: "Premium Wooden Cutting Board", category: "Home Essentials", emoji: "🪵", price: 599, unit: "6 pcs", rating: 4.6, reviewCount: 12 },
]);

// ---------- Orders & Payouts ----------

const CUSTOMERS = [
  { name: "Aman Gupta", contact: "9812340001", email: "aman.gupta@gmail.com" },
  { name: "Priya Sharma", contact: "9812340002", email: "priya.sharma@gmail.com" },
  { name: "Rohan Mehta", contact: "9812340003", email: "rohan.mehta@gmail.com" },
  { name: "Amit Verma", contact: "9812340004", email: "amit.verma@gmail.com" },
  { name: "Sneha Reddy", contact: "9812340005", email: "sneha.reddy@gmail.com" },
];
const PAYOUT_PLAN = [
  { store: "FreshMart Grocery", status: "pending", orders: [{ amount: 300, items: 10 }, { amount: 645, items: 5 }, { amount: 300, items: 4 }, { amount: 300, items: 17 }] },
  { store: "StyleWear", status: "pending", orders: [{ amount: 2600, items: 2 }, { amount: 3100, items: 1 }, { amount: 2856, items: 3 }, { amount: 1500, items: 1 }, { amount: 900, items: 2 }] },
  { store: "ElectroHub", status: "processing", orders: [{ amount: 899, items: 1 }, { amount: 1499, items: 1 }, { amount: 649, items: 2 }, { amount: 1200, items: 1 }, { amount: 899, items: 1 }, { amount: 1200, items: 2 }, { amount: 649, items: 1 }, { amount: 899, items: 1 }, { amount: 1499, items: 1 }, { amount: 563, items: 1 }] },
  { store: "SnackZone", status: "failed", orders: [{ amount: 300, items: 6 }, { amount: 2500, items: 30 }, { amount: 6156, items: 40 }], failureReason: "The destination bank could not process the transaction at this time. The payout will be automatically retried within 24 hours." },
  { store: "Green Basket", status: "success", orders: [{ amount: 18500 / 8, items: 2 }, { amount: 18500 / 8, items: 3 }, { amount: 18500 / 8 * 3, items: 4 }, { amount: 18500 / 8 * 3, items: 5 }] },
  { store: "Ghar Sansar", status: "success", orders: [{ amount: 8956 / 14 * 4, items: 4 }, { amount: 8956 / 14 * 5, items: 6 }, { amount: 8956 / 14 * 5, items: 4 }] },
];

let orderSeq = 1001;
let payoutSeq = 1001;
const now = new Date("2026-05-20T10:15:00.000Z");

for (const plan of PAYOUT_PLAN) {
  const storeId = byName[plan.store];
  if (!storeId) continue;

  const grossSales = Math.round(plan.orders.reduce((sum, o) => sum + o.amount, 0));
  const platformFees = Math.round(grossSales * 0.1);
  const gstOnFees = Math.round(platformFees * 0.18);
  const netPayout = grossSales - platformFees - gstOnFees;

  const payoutNumber = `PAY-${payoutSeq++}`;
  const isTerminal = plan.status === "success" || plan.status === "failed";
  const [payout] = await Payout.create([
    {
      payoutNumber,
      storeId,
      grossSales,
      platformFees,
      gstOnFees,
      netPayout,
      status: plan.status,
      initiatedOn: now,
      completedOn: isTerminal ? new Date(now.getTime() + 57 * 60 * 1000) : null,
      failureReason: plan.failureReason ?? "",
    },
  ]);

  await Order.insertMany(
    plan.orders.map((o, i) => {
      const customer = CUSTOMERS[i % CUSTOMERS.length];
      return {
        orderNumber: `TRAN-${orderSeq++}`,
        storeId,
        customerName: customer.name,
        customerContact: customer.contact,
        customerEmail: customer.email,
        itemCount: o.items,
        amount: Math.round(o.amount),
        orderDate: now,
        status: "success",
        payoutId: payout._id,
      };
    })
  );
}

// A few standalone transactions not (yet) part of any payout batch,
// including a couple of failed payments, so the Transactions page
// has variety beyond what's rolled into a Payout.
const STANDALONE_TRANSACTIONS = [
  { store: "FreshMart Grocery", amount: 8956, items: 19, status: "success" },
  { store: "Ashok Kirana", amount: 1298, items: 5, status: "success" },
  { store: "Durga Store", amount: 639, items: 10, status: "success" },
  { store: "FreshMart Grocery", amount: 800, items: 3, status: "failed" },
];

await Order.insertMany(
  STANDALONE_TRANSACTIONS.map((t, i) => {
    const storeId = byName[t.store];
    const customer = CUSTOMERS[i % CUSTOMERS.length];
    return {
      orderNumber: `TRAN-${orderSeq++}`,
      storeId,
      customerName: customer.name,
      customerContact: customer.contact,
      customerEmail: customer.email,
      itemCount: t.items,
      amount: t.amount,
      orderDate: now,
      status: t.status,
      payoutId: null,
    };
  })
);

const storeCount = await Store.countDocuments();
const productCount = await Product.countDocuments();
const payoutCount = await Payout.countDocuments();
const orderCount = await Order.countDocuments();
console.log(
  `Seeded ${storeCount} stores, ${productCount} products, ${payoutCount} payouts and ${orderCount} orders.`
);
await mongoose.disconnect();
