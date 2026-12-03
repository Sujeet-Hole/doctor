export const clinicConfig = {
  doctorName: "Dr. Name",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  email: "care@example.com",
  address: "123 Health Care Lane, Mumbai, Maharashtra 400001",
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM",
  mapEmbedUrl:
    "https://www.google.com/maps?q=123+Health+Care+Lane,+Mumbai,+Maharashtra+400001&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=123+Health+Care+Lane,+Mumbai,+Maharashtra+400001",
  socialLinks: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const phoneHref = `tel:${clinicConfig.phone.replaceAll(" ", "")}`;
export const whatsappHref = `https://wa.me/${clinicConfig.whatsappNumber}`;