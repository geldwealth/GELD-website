export type CatalogProduct = {
  name: string;
  slug?: string;
  iconType: "coin" | "crown";
  badge?: string;
  value?: string;
  highlight?: boolean;
  featured?: boolean;
  bullets: string[];
};

export const MINI_STOCK_PORTFOLIOS_NAME = "Mini stock portfolios (Professionally managed)";

export const catalogProducts: CatalogProduct[] = [
  {
    name: "Mutual Funds",
    slug: "mutual-funds",
    iconType: "coin",
    badge: "Monthly savings",
    value: "₹500/ Month",
    featured: true,
    bullets: [
      "Start SIPs in next multibagger schemes",
      "Get Customised portfolio advise on correct scheme mix",
      "With easy step ups to grow as you earn",
    ],
  },
  {
    name: MINI_STOCK_PORTFOLIOS_NAME,
    slug: "mini-stock-portfolio",
    iconType: "crown",
    badge: "Lumpsum Investment",
    value: "₹2.5 Lakhs",
    highlight: true,
    featured: true,
    bullets: [
      "Investments in 20 to 25 largecap / multicap stocks",
      "Managed by top fund managers such as Pankaj Murarka, Dipen Seth and Sunil Singhania",
      "Each manager's full track record is shared with you before you invest",
    ],
  },
  {
    name: "PMS",
    slug: "pms",
    iconType: "coin",
    badge: "Lumpsum Investment",
    value: "₹50 Lakhs",
    featured: true,
    bullets: [
      "Focused portfolio of 20 to 25 handpicked stocks by India's top fund managers, not 100+ holdings like a typical mutual fund",
      "Concentrated, high-conviction portfolios with clear monthly reporting",
      "Access to elite PMS houses including Abakkus, Carnelian, MOAMC, Renaissance, Buoyant & more",
    ],
  },
  {
    name: "AIF",
    slug: "aif",
    iconType: "coin",
    badge: "Private Equity, Pre-IPO",
    value: "₹1 Crore",
    featured: true,
    bullets: [
      "Exclusive pre-IPO entry into up to 20 unlisted companies or real estate projects",
      "Private equity not available in the grey market",
    ],
  },
  {
    name: "Fixed Income Offerings",
    iconType: "coin",
    bullets: [
      "Bonds and fixed income options chosen for credit quality, not just yield.",
      "Perfect for your debt portfolio and ideal for those who want steady monthly income.",
      "We explain the rating, the lock-in and the risks before you invest.",
    ],
  },
  {
    name: "Algo Trading Software",
    iconType: "coin",
    bullets: [
      "Research backed algo of top fund house of India",
      "Trades on your existing Mutual funds/ stock portfolio",
      "Aims to put your existing holdings to work, with the risks explained upfront",
      "Runs on your existing portfolio, with no fresh capital needed",
    ],
  },
  {
    name: "Personal & Professional Loans",
    slug: "loans",
    iconType: "coin",
    bullets: [
      "Personal, professional and business loans, compared across lenders.",
      "We explain the full cost, including fees, and handle the paperwork with you.",
    ],
  },
  {
    name: "Life & Health Insurance",
    slug: "insurance",
    iconType: "coin",
    bullets: [
      "Insurance is the first step in personal finance. One big hospital bill can undo years of investing.",
      "We calculate your insurance needs based on real-life goals and responsibilities.",
    ],
  },
  {
    name: "Shariah-Compliant Investment Options",
    iconType: "coin",
    bullets: [
      "Investments that align with your values and your goals.",
      "We offer a range of Shariah-compliant options across CMS, mini-PMS, mutual funds, trades, and more.",
    ],
  },
];

export const featuredCatalogProducts = catalogProducts.filter((product) => product.featured);
