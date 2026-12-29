export type Currency = 'EUR' | 'GBP' | 'USD';
export type GenderPref = 'all' | 'femme' | 'homme';
export type SizeSystem = 'EU' | 'FR' | 'IT' | 'US' | 'INTL';
export type ShippingFlow = 'direct' | 'authenticated';
export type ProductCondition = 'Neuf avec étiquette' | 'Excellent état' | 'Très bon état' | 'Bon état';
export type AuthDecisionStatus = 'en_attente' | 'etape_1' | 'etape_2' | 'accepte' | 'refuse' | 'non_conforme';
export type OfferStatus = 'en_attente' | 'contre_offre' | 'acceptee' | 'refusee' | 'expiree';
export type ViewTab =
  | 'home'
  | 'catalog'
  | 'sell'
  | 'offers'
  | 'cart'
  | 'orders'
  | 'account'
  | 'backoffice'
  | 'docs';

export interface SizeConversion {
  EU: string;
  FR: string;
  IT: string;
  US: string;
  INTL: string;
}

export interface SellerProfile {
  id: string;
  name: string;
  type: 'particulier' | 'pro';
  country: string;
  rating: number;
  salesCount: number;
  verified: boolean;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  subCategory: string;
  gender: 'femme' | 'homme' | 'unisexe';
  condition: ProductCondition;
  description: string;
  material: string;
  color: string;
  priceEur: number;
  originalPriceEur?: number;
  size: SizeConversion;
  shipFromCountry: string;
  isVintage: boolean;
  isEditorPick: boolean;
  isTrending: boolean;
  isNew: boolean;
  authEligible: boolean;
  images: string[];
  seller: SellerProfile;
  status: 'live' | 'draft' | 'pending_moderation' | 'sold';
  scheduledDropPercent?: number;
  scheduledDropDate?: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  flow: ShippingFlow;
  agreedPriceEur?: number;
}

export interface Offer {
  id: string;
  productId: string;
  buyerName: string;
  sellerName: string;
  amountEur: number;
  counterAmountEur?: number;
  lastBy: 'buyer' | 'seller';
  status: OfferStatus;
  expiresAt: string;
  message?: string;
}

export interface AuthCase {
  id: string;
  orderId: string;
  productId: string;
  productTitle: string;
  brand: string;
  image: string;
  sellerName: string;
  status: AuthDecisionStatus;
  expert1Done: boolean;
  expert1Notes: string;
  expert2Done: boolean;
  expert2Notes: string;
  slaBusinessDays: number;
  updatedAt: string;
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  brand: string;
  image: string;
  sellerName: string;
  flow: ShippingFlow;
  priceEur: number;
  buyerFeeEur: number;
  authFeeEur: number;
  shippingEur: number;
  taxEur: number;
  dutyEur: number;
  discountEur: number;
  totalEur: number;
  currency: Currency;
  country: string;
  paymentMethod: string;
  escrowStatus: 'bloque' | 'libere' | 'rembourse';
  trackingStatus: 'paye' | 'envoye_vendeur' | 'en_authentification' | 'expedie_acheteur' | 'livre';
  trackingNumber: string;
  authStatus?: AuthDecisionStatus;
  disputeStatus?: 'aucun' | 'ouvert' | 'resolu_rembourse' | 'resolu_maintenu';
  disputeReason?: string;
  rating?: number;
  createdAt: string;
}

export interface Dispute {
  id: string;
  orderId: string;
  productTitle: string;
  buyerName: string;
  reason: string;
  status: 'ouvert' | 'en_cours' | 'resolu_rembourse' | 'resolu_maintenu';
  createdAt: string;
}

export interface CommissionRule {
  id: string;
  label: string;
  sellerType: 'particulier' | 'pro';
  currency: Currency;
  minPrice: number;
  maxPrice: number | null;
  commissionPercent: number;
  paymentProcessingPercent: number;
  buyerServiceFeePercent: number;
  authFeeFlat: number;
}

export interface Promotion {
  id: string;
  code: string;
  label: string;
  percent: number;
  active: boolean;
  type: 'bienvenue' | 'parrainage' | 'campagne';
}

export interface PriceAlert {
  id: string;
  label: string;
  query: string;
  brand?: string;
  maxPriceEur?: number;
  type: 'prix' | 'nouveautes';
  createdAt: string;
}

export interface EditorialArticle {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  content: string[];
}

export interface CelebrityCloset {
  id: string;
  name: string;
  role: string;
  tagline: string;
  image: string;
  productIds: string[];
}

export interface UserAddress {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface UserProfile {
  loggedIn: boolean;
  name: string;
  email: string;
  role: 'acheteur' | 'vendeur' | 'pro' | 'admin';
  kycStatus: 'non_verifie' | 'en_cours' | 'verifie';
  locale: 'fr' | 'en';
  country: string;
  currency: Currency;
  referralCode: string;
  referralCreditsUsed: boolean;
  addresses: UserAddress[];
  payoutIban: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    priceAlerts: boolean;
  };
}

export interface BannerConfig {
  id: string;
  message: string;
  ctaLabel: string;
  targetTab: ViewTab;
  active: boolean;
}
