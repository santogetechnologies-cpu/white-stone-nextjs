// Replace these values only with approved business-card and commercial-register details.
// Environment variables override the defaults; the defaults are the confirmed public details.
const env = name => process.env[name]?.trim();

export const company = {
  name: 'White Stone GmbH',
  email: env('NEXT_PUBLIC_BUSINESS_EMAIL') || 'info@whitestonegmbh.de',
  phone: env('NEXT_PUBLIC_BUSINESS_PHONE') || '+49 89 55288211',
  mobile: env('NEXT_PUBLIC_BUSINESS_MOBILE') || '+49 178 8337216',
  address: env('NEXT_PUBLIC_BUSINESS_ADDRESS') || 'Implerstraße 53, 81371 München',
  // Structured postal address for search engines (schema.org PostalAddress).
  postal: {
    streetAddress: 'Implerstraße 53',
    postalCode: '81371',
    addressLocality: 'München',
    addressRegion: 'Bayern',
    addressCountry: 'DE'
  },
  director: 'Saqib Ali',
  registerCourt: 'Amtsgericht München',
  registerNumber: '[HRB-Nummer ergänzen]',
  vatId: '[USt-IdNr. gemäß § 27a UStG ergänzen]',
  insurer: 'Allianz Versicherungs-AG',
  insurerTerritory: { de: 'Deutschland', en: 'Germany' }
};
