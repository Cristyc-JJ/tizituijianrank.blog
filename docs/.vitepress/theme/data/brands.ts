import brandsRaw from '../../../../data/brands.json';

export interface BrandPlan {
  name: string;
  trafficGB: number | null;
  monthPrice: number | null;
  quarterPrice: number | null;
  halfYearPrice: number | null;
  yearPrice: number | null;
  onetimePrice: number | null;
  deviceLimit: number | null;
  note: string;
}

export interface BrandItem {
  id: string;
  rank: number;
  name: string;
  englishName: string;
  featured: boolean;
  logo: string;
  logoType: 'official' | 'text-mark';
  logoSource: string;
  positioning: string;
  summary: string;
  registerUrl: string;
  registerUrls?: string[];
  panelUrl: string;
  officialSiteUrl: string;
  lineType: string;
  regions: string;
  trafficMultiplier: string;
  deviceLimit: string;
  clients: string;
  refundPolicy: string;
  supportInfo: string;
  operationStatus: string;
  plans: BrandPlan[];
  plansStatus: string;
  startingMonthlyPrice: number | null;
  startingYearlyPrice: number | null;
  pros: string[];
  cons: string[];
  bestFor: string;
  notFor: string;
  sources: string[];
  verifiedAt: string;
  verificationStatus: string;
}

export const brandsData: BrandItem[] = brandsRaw as BrandItem[];

export function getFeaturedBrand(): BrandItem {
  return brandsData.find((b) => b.featured) || brandsData[0];
}

export function getBrandById(id: string): BrandItem | undefined {
  return brandsData.find((b) => b.id === id);
}

export function formatPrice(price: number | null): string {
  return price !== null ? `¥${price}` : '待核实';
}

export function calcPerGb(price: number | null, gb: number | null): string {
  if (price === null || !gb || gb <= 0) return '待核实';
  return `¥${(price / gb).toFixed(2)}/GB`;
}

export function pickBrandRegisterUrl(brand: BrandItem): string {
  const pool = brand.registerUrls && brand.registerUrls.length > 0
    ? brand.registerUrls
    : [brand.registerUrl];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function handleBrandRegisterClick(brand: BrandItem, event: MouseEvent): void {
  if (!brand.registerUrls || brand.registerUrls.length <= 1) return;
  const target = event.currentTarget as HTMLAnchorElement | null;
  if (target) {
    target.href = pickBrandRegisterUrl(brand);
  }
}
