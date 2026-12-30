export const CONTACT_INFO = {
  nameEn: "Amr Shaker",
  nameAr: "عمرو شاكر",
  email: "amrshaker842@gmail.com",
  phone: "(+20) 01207571028",
  whatsappUrl: "https://wa.me/201207571028",
  linkedinUrl: "https://www.linkedin.com/in/amrsh842",
  ronaqUrl: "https://ronaq3.odoo.com/en",
} as const;

export const ARCHIVE_CATEGORIES = [
  "All",
  "Brand Identity",
  "Brand Guidelines",
  "Canva Templates",
  "Print & Cards",
  "Campaigns & NGOs",
] as const;

export const SUBFOLDER_LABELS: Record<string, { label: string; ar: string }> = {
  "01_Brand_Guidelines": { label: "Brand Guidelines", ar: "دليل الهوية" },
  "02_Colors_&_Palette": { label: "Colors & Palette", ar: "نظام الألوان" },
  "03_Typography": { label: "Typography", ar: "الخطوط والطباعة" },
  "04_Logos_&_Marks": { label: "Logos & Marks", ar: "الشعارات والرموز" },
  "05_Canva_Templates_&_Decks": { label: "Canva Templates & Decks", ar: "القوالب والعروض" },
  "06_Print_&_Business_Cards": { label: "Print & Cards", ar: "المطبوعات والكروت" },
  "07_Final_Deliverables": { label: "Final Deliverables", ar: "المخرجات النهائية" },
};
