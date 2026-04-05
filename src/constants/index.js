export const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Investment",
  "Other Income",
];

export const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Utilities",
  "Healthcare",
  "Entertainment",
  "Investment SIP",
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

export const CATEGORY_COLORS = {
  Salary:           "#10B981",
  Freelance:        "#34D399",
  Investment:       "#6EE7B7",
  "Other Income":   "#A7F3D0",
  "Food & Dining":  "#F59E0B",
  Transport:        "#3B82F6",
  Shopping:         "#8B5CF6",
  Utilities:        "#EC4899",
  Healthcare:       "#EF4444",
  Entertainment:    "#F97316",
  "Investment SIP": "#14B8A6",
};

export const ROLES = {
  ADMIN:  "admin",
  VIEWER: "viewer",
};

export const SORT_OPTIONS = [
  { value: "date-desc",   label: "Newest First"    },
  { value: "date-asc",    label: "Oldest First"    },
  { value: "amount-desc", label: "Highest Amount"  },
  { value: "amount-asc",  label: "Lowest Amount"   },
];

export const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard"    },
  { id: "transactions", label: "Transactions" },
  { id: "insights",     label: "Insights"     },
];

export const STORAGE_KEY = "financeiq_data_v1";
