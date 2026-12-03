// DEMO PLACEHOLDERS — replace everything here with the real clinic details once confirmed.
export const clinicConfig = {
  doctorName: "Dr. Name",
  specialty: "Obstetrician & Gynaecologist",
  qualification: "MS (Obstetrics & Gynaecology)",
  city: "Mumbai",
  yearsExperience: 15,
  deliveries: "5,000+",
  phone: "+91 00000 00000",
  whatsappNumber: "910000000000", // country code + number, no "+" or spaces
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
  },
} as const;

export const phoneHref = `tel:${clinicConfig.phone.replaceAll(" ", "")}`;

/** Direct WhatsApp chat link. Pass a message to pre-fill what the patient sends. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${clinicConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultBookingMessage = `Hello ${clinicConfig.doctorName}, I would like to book an appointment.`;
