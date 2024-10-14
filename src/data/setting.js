// Free usage limit (daily) without connect wallet
export const freeDailyLimit = import.meta.env.VITE_TOKEN_FREE_USAGE_LIMIT || 4;

// Packages
export const packages = [
  {
    title: "Basic",
    balance: 60000,
    limit: 20,
  },
  {
    title: "Pro",
    balance: 110000,
    limit: 50,
  },
  {
    title: "Seer",
    balance: 200000,
    limit: 90,
  }
];