export interface Tenant {
  slug: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  settings: {
    supportWhatsapp: string;
    supportPhoneLabel: string;
    supportEmail: string;
  };
}