/** Integrated insurance carriers — logo domains for Clearbit; fallback to monogram in UI */
export type Carrier = {
  readonly id: string;
  readonly name: string;
  readonly short: string;
  readonly domain: string;
};

export const INTEGRATED_CARRIERS: readonly Carrier[] = [
  { id: "hdfc-ergo", name: "HDFC Ergo", short: "HE", domain: "hdfcergo.com" },
  { id: "icici-lombard", name: "ICICI Lombard", short: "IL", domain: "icicilombard.com" },
  { id: "sbi-general", name: "SBI General", short: "SBI", domain: "sbigeneral.in" },
  { id: "bajaj-allianz", name: "Bajaj Allianz", short: "BA", domain: "bajajallianz.com" },
  { id: "shriram-general", name: "Shriram General", short: "SG", domain: "shriramgi.com" },
  { id: "reliance-general", name: "Reliance General", short: "RG", domain: "reliancegeneral.co.in" },
  { id: "tata-aig", name: "Tata AIG", short: "TA", domain: "tataaig.com" },
  { id: "care-health", name: "Care Health", short: "CH", domain: "carehealthinsurance.com" },
  { id: "niva-bupa", name: "Niva Bupa", short: "NB", domain: "nivabupa.com" },
  { id: "manipal-cigna", name: "Manipal Cigna", short: "MC", domain: "manipalcigna.com" },
  { id: "chola-ms", name: "Chola MS", short: "CM", domain: "cholainsurance.com" },
  { id: "future-generali", name: "Future Generali", short: "FG", domain: "generalicentralinsurance.com" },
  { id: "new-india", name: "New India Assurance", short: "NIA", domain: "newindia.co.in" },
  { id: "oriental", name: "Oriental Insurance", short: "OI", domain: "orientalinsurance.org.in" },
  { id: "royal-sundaram", name: "Royal Sundaram", short: "RS", domain: "royalsundaram.in" },
  { id: "digit", name: "Digit", short: "DG", domain: "godigit.com" },
  { id: "magma-hdi", name: "Magma HDI", short: "MH", domain: "magmahdi.com" },
  { id: "kotak-general", name: "Kotak General", short: "KG", domain: "kotakgeneral.com" },
  { id: "raheja-qbe", name: "Raheja QBE", short: "RQ", domain: "rahejaqbe.com" },
  { id: "universal-sompo", name: "Universal Sompo", short: "US", domain: "universalsompo.com" },
  { id: "zuno", name: "Zuno", short: "ZN", domain: "zuno.in" },
  { id: "star-health", name: "Star Health", short: "SH", domain: "starhealth.in" },
  { id: "hdfc-life", name: "HDFC Life", short: "HL", domain: "hdfclife.com" },
  { id: "max-life", name: "Max Life", short: "ML", domain: "maxlifeinsurance.com" },
  { id: "icici-prudential", name: "ICICI Prudential", short: "IP", domain: "iciciprulife.com" },
] as const;

export const CARRIER_COUNT_LABEL = `${INTEGRATED_CARRIERS.length}+` as const;

export function carrierLogoUrl(domain: string): string {
  return `https://logo.clearbit.com/${domain}`;
}
