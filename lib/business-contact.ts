export const businessContact = {
  email: "findusedstore@gmail.com",
  phone: "+919886579923",
  phoneDisplay: "+91 98865 79923",
  whatsapp: "https://wa.me/919886579923",
};

export function whatsappUrl(message?: string) {
  return message ? `${businessContact.whatsapp}?text=${encodeURIComponent(message)}` : businessContact.whatsapp;
}
