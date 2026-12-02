export const khayat = {
  name: "الخياط",
  path: "/alkhayat",
  title: "برنامج الخياط لإدارة محلات الخياطة والتفصيل",
  description: "نظّم محلك ببرنامج الخياط: مقاسات العملاء، الطلبات، المعمل، الفواتير والحسابات في مكان واحد. تابع شغلك من الجوال واطلب تفاصيل التجربة عبر واتساب.",
  whatsapp: "97433224627",
  phoneDisplay: "+974 3322 4627",
  contactMessage: "السلام عليكم، أريد معرفة تفاصيل تجربة برنامج الخياط لإدارة محلات الخياطة.",
} as const;

export const khayatContactUrl = `https://wa.me/${khayat.whatsapp}?text=${encodeURIComponent(khayat.contactMessage)}`;
