/**
 * All copy for the /webinar page. Edit here; no component changes needed.
 * Date, fee and the payment link live in lib/webinar-config.ts.
 * Nothing here is a client case study or a real deal: the finance cards describe products.
 */
import { webinar } from "./webinar-config";

export const nav = [
  { label: "About Webinar", href: "#about" },
  { label: "What You'll Learn", href: "#learn" },
  { label: "Mentors", href: "#mentors" },
  { label: "FAQ", href: "#faq" },
];

export const contactPhone = "+91 9175827909";

export const hero = {
  pill: `${webinar.durationLabel} Trade Finance Webinar`,
  lead: "Turn your export orders into",
  highlight: "Funded Trade",
  tail: "with the right finance",
  text: "Learn the practical roadmap to fund your imports and exports, use letters of credit safely and get paid faster.",
  perks: [
    `Live ${webinar.durationLabel} practical session`,
    "Pre-shipment, post-shipment and LC finance, explained",
    "Live Q&A with the RBK TradeXchange team",
  ],
};

export const stats = [
  { value: 90, suffix: " min", label: "Live session", sub: "One focused, practical session", tone: "blue" },
  { value: 6, label: "Practical modules", sub: "From the basics to your roadmap", tone: "amber" },
  { value: 3, label: "Finance categories", sub: "Pre-shipment · Post-shipment · LC", tone: "blue" },
  { value: webinar.fee, prefix: "₹", label: "One-time fee", sub: "Live Q&A included", tone: "amber" },
] as const;

/** Same categories as the Finance menu and the Trade Portal application. */
export const useCases = [
  {
    group: "Pre-shipment",
    name: "Packing Credit",
    for: "Exporters with a confirmed order",
    when: "Before the goods ship",
    get: "Working capital to buy, make and pack",
    docs: "KYC, P&L, provisional financials",
    icon: "package",
  },
  {
    group: "Pre-shipment",
    name: "Pre-Shipment Loan",
    for: "Exporters fulfilling a purchase order",
    when: "Against the buyer's PO",
    get: "Funds to deliver the order on time",
    docs: "Purchase order, audited financials",
    icon: "clipboard",
  },
  {
    group: "Post-shipment",
    name: "Invoice Discounting",
    for: "Sellers waiting 60-90 days to be paid",
    when: "After the invoice is raised",
    get: "Cash now instead of on the due date",
    docs: "Commercial invoice, bill of lading",
    icon: "receipt",
  },
  {
    group: "Post-shipment",
    name: "Bill Discounting",
    for: "Exporters with shipping documents",
    when: "Once documents are presented",
    get: "Payment against the bill of exchange",
    docs: "Bill of lading, letter of credit",
    icon: "file",
  },
  {
    group: "LC finance",
    name: "LC Discounting",
    for: "Exporters holding a letter of credit",
    when: "After a compliant presentation",
    get: "Early cash, payment risk on the bank",
    docs: "LC draft, supporting LC documents",
    icon: "landmark",
  },
  {
    group: "LC finance",
    name: "Back-to-Back LC",
    for: "Traders buying to sell on",
    when: "When you hold your buyer's LC",
    get: "An LC for your supplier, no cash locked",
    docs: "LC draft, provisional financials",
    icon: "layers",
  },
] as const;

export const why = [
  { title: "Get paid faster", text: "Turn invoices and shipping documents into cash instead of waiting for the due date.", art: "coins" },
  { title: "Protect every shipment", text: "Letters of credit move payment risk from your buyer to a bank you can trust.", art: "shield" },
  { title: "Free up working capital", text: "Fund the next order while the last one is still at sea.", art: "flow" },
  { title: "Take bigger orders", text: "Say yes to larger buyers without stretching your own balance sheet.", art: "bars" },
  { title: "Win lender confidence", text: "Clean, consistent documents make every application faster to approve.", art: "network" },
  { title: "Grow into new markets", text: "Trade with new countries knowing how the money will move.", art: "route" },
] as const;

export const modules = [
  {
    t: "The trade finance landscape",
    d: "How funding fits an import or export cycle, who the lenders are, and pre-shipment vs post-shipment finance.",
    art: "landscape",
  },
  {
    t: "Pre-shipment finance",
    d: "Packing credit and pre-shipment loans: funding production before the goods leave the factory.",
    art: "pre",
  },
  {
    t: "Post-shipment finance",
    d: "Invoice and bill discounting: turning shipped goods into cash without waiting for the buyer.",
    art: "post",
  },
  {
    t: "Letters of credit & discrepancies",
    d: "LC discounting, back-to-back LCs and how UCP 600 checks work, so your documents are not refused.",
    art: "lc",
  },
  {
    t: "Your trade finance roadmap",
    d: "Order → finance → shipment → documents → payment: what to prepare at every stage of the trade.",
    art: "roadmap",
  },
  {
    t: "Common mistakes + live Q&A",
    d: "The errors that delay funding, and answers to your questions from our team.",
    art: "qa",
  },
] as const;

export const team = {
  text:
    "RBK TradeXchange is an Indian trade-finance technology platform. Importers and exporters use it to manage trade documents, apply for business finance and receive quotations from participating lenders.",
  features: [
    { title: "AI document analysis", text: "Extracts fields, cross-checks documents and flags discrepancies.", icon: "scan" },
    { title: "Business finance", text: "Apply across finance categories with requirements that fit each product.", icon: "landmark" },
    { title: "Lender quotations", text: "Participating lenders review your application and quote independently.", icon: "handshake" },
    { title: "E-Docs Studio", text: "Proforma invoices, contracts and packing lists from templates.", icon: "file" },
  ],
} as const;

export const covered = [
  ["Letter of Credit", "Packing Credit", "Bill Discounting", "Invoice Discounting", "Back-to-Back LC", "Pre-Shipment Loan", "Supply Chain Finance", "Working Capital"],
  ["Bill of Lading", "Commercial Invoice", "Packing List", "Certificate of Origin", "Purchase Order", "UCP 600", "Incoterms", "LC Discrepancies"],
];

export const faqs = [
  {
    q: "When and where is the webinar?",
    a: "It is a live online session. The date and time are shown at the top of this page, and the joining link is sent to your registered email before the session.",
  },
  {
    q: "What is the registration fee?",
    a: `A one-time fee of ₹${webinar.fee}. You pay on Cashfree's secure payment page using UPI, cards, net banking or wallets.`,
  },
  {
    q: "Who should attend?",
    a: "Exporters, importers, MSMEs, traders and finance teams who want a clear, practical view of trade finance.",
  },
  {
    q: "Do I need any preparation?",
    a: "No. If you like, bring a real trade or a question you want answered in the live Q&A.",
  },
  {
    q: "What is trade finance?",
    a: "Funding and risk tools that help importers and exporters pay and get paid: packing credit, invoice and bill discounting, letters of credit and more.",
  },
  {
    q: "Can I speak to the team one-on-one after the webinar?",
    a: "Yes. Use the contact page or call us and our team will set up a conversation about your trade.",
  },
];

export const disclaimer =
  "This webinar is for educational purposes only and is not financial advice. RBK TradeXchange is a technology platform; any financing is offered by participating lenders and is subject to their own approval.";

/** The three finance categories in the website's Finance menu, with both sub-categories each. */
export const financeCats = [
  {
    id: "pre-shipment",
    name: "Pre-Shipment Finance",
    tag: "Before the goods ship",
    tone: "blue",
    intro:
      "Funding for the stage before shipment: buying raw material, producing, packing and delivering an export order. It is linked to a confirmed order, a purchase order or a letter of credit.",
    subs: [
      {
        name: "Packing Credit",
        icon: "package",
        summary:
          "A short-term working-capital advance given to an exporter against a confirmed export order or LC, so you can buy material, process and pack the goods before they ship.",
        who: "Exporters holding a confirmed order or LC",
        when: "After the order is confirmed, before shipment",
        get: "Working capital to buy, make and pack",
        steps: ["Confirmed export order or LC", "Apply with KYC and financials", "Funds released for production and packing", "Ship the goods; export proceeds repay"],
        docs: ["KYC Documents", "Company Documents", "P&L Statements", "Provisional Financials"],
      },
      {
        name: "Pre-Shipment Loan",
        icon: "clipboard",
        summary:
          "A loan against your buyer's purchase order that gives you the funds to fulfil that order on time, without waiting for the buyer to pay.",
        who: "Exporters fulfilling a buyer's purchase order",
        when: "Against the purchase order, before dispatch",
        get: "Funds to deliver the order on time",
        steps: ["Receive the buyer's purchase order", "Apply with audited financials", "Funds released to fulfil the order", "Deliver; repay from the sale proceeds"],
        docs: ["KYC Documents", "Company Documents", "Audited Financials", "Purchase Order"],
      },
    ],
  },
  {
    id: "post-shipment",
    name: "Post-Shipment Finance",
    tag: "After the goods ship",
    tone: "amber",
    intro:
      "Funding for the gap between shipping the goods and receiving the buyer's payment. You turn invoices and shipping documents into cash instead of waiting for the due date.",
    subs: [
      {
        name: "Invoice Discounting",
        icon: "receipt",
        summary:
          "Get an advance against an invoice you have already raised. Instead of waiting 60 to 90 days for the buyer to pay, you receive cash now and the lender collects when the invoice is due.",
        who: "Sellers who wait for buyers to pay on credit terms",
        when: "After the invoice is raised and goods are shipped",
        get: "Cash now instead of on the due date",
        steps: ["Ship the goods and raise the invoice", "Submit invoice and shipping documents", "Lender advances funds against the invoice", "Buyer pays on the due date; lender settles"],
        docs: ["KYC Documents", "Company Documents", "Commercial Invoice", "Bill of Lading"],
      },
      {
        name: "Bill Discounting",
        icon: "file",
        summary:
          "Receive payment against the export bill once your shipping documents are presented, rather than holding the bill until the buyer settles it at maturity.",
        who: "Exporters who hold shipping documents and a bill",
        when: "Once documents are presented",
        get: "Payment against the bill of exchange",
        steps: ["Ship and prepare the export documents", "Present the bill with the documents", "Lender discounts the bill and pays you", "Bill is collected at maturity"],
        docs: ["KYC Documents", "Company Documents", "Bill of Lading", "Letter of Credit"],
      },
    ],
  },
  {
    id: "lc",
    name: "LC Discounting",
    tag: "Backed by a letter of credit",
    tone: "sky",
    intro:
      "Finance built around a letter of credit, a bank's promise to pay when compliant documents are presented. It moves payment risk from your buyer to the issuing bank and can unlock cash early.",
    subs: [
      {
        name: "LC Discounting",
        icon: "landmark",
        summary:
          "Ask a lender to pay you early for a usance LC that matures later. The lender deducts a discount and collects from the issuing bank on the due date.",
        who: "Exporters holding a letter of credit",
        when: "After a compliant presentation of documents",
        get: "Early cash, with payment risk on the bank",
        steps: ["Receive the LC from your buyer's bank", "Ship and present compliant documents", "Lender pays you early, less a discount", "Issuing bank pays the lender at maturity"],
        docs: ["KYC Documents", "Company Documents", "LC Draft", "Supporting LC Documents"],
      },
      {
        name: "Back-to-Back LC",
        icon: "layers",
        summary:
          "A second LC opened in favour of your supplier, backed by the LC your own buyer has issued to you. It lets traders pay suppliers without locking up their own cash.",
        who: "Traders who buy goods to sell on",
        when: "When you hold your buyer's LC",
        get: "An LC for your supplier, with no cash locked",
        steps: ["Receive your buyer's (master) LC", "Apply with the LC draft and financials", "A second LC is opened for your supplier", "Supplier ships; documents settle both LCs"],
        docs: ["KYC Documents", "Company Documents", "LC Draft", "Provisional Financials"],
      },
    ],
  },
] as const;
