import { TODAY, type WarrantyItem } from "./warranty"

function offsetDate(monthsDelta: number, daysDelta = 0): string {
  const d = new Date(TODAY)
  d.setUTCMonth(d.getUTCMonth() + monthsDelta)
  d.setUTCDate(d.getUTCDate() + daysDelta)
  return d.toISOString().slice(0, 10)
}

export const SEED: WarrantyItem[] = [
  {
    id: "1",
    product: 'MacBook Pro 14"',
    brand: "Apple",
    category: "Electronics",
    serial: "C02XL0ACJGH7",
    purchaseDate: offsetDate(-12, 53),
    warrantyMonths: 12,
    price: 2499,
    receipt: true,
    store: "Apple Store — Regent St.",
  },
  {
    id: "2",
    product: "Bosch Series 6 Dishwasher",
    brand: "Bosch",
    category: "Appliance",
    serial: "SMV6ZCX01G-2024",
    purchaseDate: offsetDate(-24, -176),
    warrantyMonths: 24,
    price: 749,
    receipt: true,
    store: "John Lewis",
  },
  {
    id: "3",
    product: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Electronics",
    serial: "SN-XM5-889201",
    purchaseDate: offsetDate(-12, 290),
    warrantyMonths: 12,
    price: 379,
    receipt: false,
    store: "Amazon",
  },
  {
    id: "4",
    product: "Dyson V15 Detect",
    brand: "Dyson",
    category: "Appliance",
    serial: "DY-V15-4471902",
    purchaseDate: offsetDate(-24, 20),
    warrantyMonths: 24,
    price: 599,
    receipt: true,
    store: "Currys",
  },
  {
    id: "5",
    product: "Garmin Fenix 7",
    brand: "Garmin",
    category: "Wearable",
    serial: "GRM-F7-0025518",
    purchaseDate: offsetDate(-24, 32),
    warrantyMonths: 24,
    price: 599,
    receipt: true,
    store: "Garmin.com",
  },
  {
    id: "6",
    product: "Herman Miller Aeron",
    brand: "Herman Miller",
    category: "Furniture",
    serial: "HM-AER-2021-77",
    purchaseDate: offsetDate(-65, 0),
    warrantyMonths: 144,
    price: 1395,
    receipt: true,
    store: "Herman Miller Store",
  },
]
