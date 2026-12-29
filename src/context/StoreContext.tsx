import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AuthCase,
  AuthDecisionStatus,
  BannerConfig,
  CartItem,
  CelebrityCloset,
  CommissionRule,
  Currency,
  Dispute,
  EditorialArticle,
  GenderPref,
  Offer,
  Order,
  PriceAlert,
  Product,
  Promotion,
  ShippingFlow,
  SizeSystem,
  UserProfile,
  ViewTab,
} from '../types';
import {
  INITIAL_ALERTS,
  INITIAL_ARTICLES,
  INITIAL_AUTH_CASES,
  INITIAL_BANNERS,
  INITIAL_CLOSETS,
  INITIAL_COMMISSION_RULES,
  INITIAL_DISPUTES,
  INITIAL_OFFERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_PROMOTIONS,
  INITIAL_USER,
} from '../data/seed';
import { computeFeeBreakdown, estimateTaxAndDuty, safeLoad, safeSave } from '../utils/marketplace';

const STORAGE_KEY = 'olivia_state_v1';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface CatalogPreset {
  query?: string;
  brand?: string;
  category?: string;
  vintageOnly?: boolean;
  editorPickOnly?: boolean;
  trendingOnly?: boolean;
  newOnly?: boolean;
  closetProductIds?: string[];
}

interface StoreContextValue {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  genderPref: GenderPref;
  setGenderPref: (g: GenderPref) => void;
  sizeSystem: SizeSystem;
  setSizeSystem: (s: SizeSystem) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  catalogPreset: CatalogPreset;
  openCatalogWith: (preset: CatalogPreset) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  selectedArticle: EditorialArticle | null;
  setSelectedArticle: (a: EditorialArticle | null) => void;
  products: Product[];
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  cart: CartItem[];
  addToCart: (productId: string, flow: ShippingFlow, agreedPriceEur?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartFlow: (productId: string, flow: ShippingFlow) => void;
  clearCart: () => void;
  offers: Offer[];
  createOffer: (productId: string, amountEur: number, message?: string) => void;
  counterOffer: (offerId: string, amountEur: number) => void;
  respondOffer: (offerId: string, action: 'accept' | 'decline') => void;
  createProduct: (product: Omit<Product, 'id' | 'createdAt' | 'seller'>) => void;
  publishDraft: (productId: string) => void;
  moderateProduct: (productId: string, approve: boolean) => void;
  toggleEditorPick: (productId: string) => void;
  orders: Order[];
  checkoutOrder: (params: {
    promoCode?: string;
    useReferral?: boolean;
    paymentMethod: string;
    country: string;
  }) => Order[];
  openDispute: (orderId: string, reason: string) => void;
  rateOrder: (orderId: string, rating: number) => void;
  authCases: AuthCase[];
  updateAuthCase: (
    caseId: string,
    payload: {
      stage: 'expert1' | 'expert2' | 'final';
      decision?: AuthDecisionStatus;
      notes?: string;
    }
  ) => void;
  disputes: Dispute[];
  resolveDispute: (disputeId: string, resolution: 'resolu_rembourse' | 'resolu_maintenu') => void;
  commissionRules: CommissionRule[];
  updateCommissionRule: (rule: CommissionRule) => void;
  promotions: Promotion[];
  addPromotion: (promo: Omit<Promotion, 'id'>) => void;
  togglePromotion: (promoId: string) => void;
  banners: BannerConfig[];
  updateBanner: (banner: BannerConfig) => void;
  articles: EditorialArticle[];
  closets: CelebrityCloset[];
  alerts: PriceAlert[];
  addAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  removeAlert: (id: string) => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  toasts: Toast[];
  pushToast: (message: string, type?: Toast['type']) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

interface PersistedState {
  genderPref: GenderPref;
  sizeSystem: SizeSystem;
  products: Product[];
  favorites: string[];
  cart: CartItem[];
  offers: Offer[];
  orders: Order[];
  authCases: AuthCase[];
  disputes: Dispute[];
  commissionRules: CommissionRule[];
  promotions: Promotion[];
  banners: BannerConfig[];
  alerts: PriceAlert[];
  user: UserProfile;
}

function getInitialState(): PersistedState {
  return safeLoad<PersistedState>(STORAGE_KEY, {
    genderPref: 'all',
    sizeSystem: 'FR',
    products: INITIAL_PRODUCTS,
    favorites: ['ol-101', 'ol-104'],
    cart: [],
    offers: INITIAL_OFFERS,
    orders: INITIAL_ORDERS,
    authCases: INITIAL_AUTH_CASES,
    disputes: INITIAL_DISPUTES,
    commissionRules: INITIAL_COMMISSION_RULES,
    promotions: INITIAL_PROMOTIONS,
    banners: INITIAL_BANNERS,
    alerts: INITIAL_ALERTS,
    user: INITIAL_USER,
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => getInitialState(), []);

  const [activeTab, setActiveTab] = useState<ViewTab>('home');
  const [genderPref, setGenderPref] = useState<GenderPref>(initial.genderPref);
  const [sizeSystem, setSizeSystem] = useState<SizeSystem>(initial.sizeSystem);
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [favorites, setFavorites] = useState<string[]>(initial.favorites);
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [offers, setOffers] = useState<Offer[]>(initial.offers);
  const [orders, setOrders] = useState<Order[]>(initial.orders);
  const [authCases, setAuthCases] = useState<AuthCase[]>(initial.authCases);
  const [disputes, setDisputes] = useState<Dispute[]>(initial.disputes);
  const [commissionRules, setCommissionRules] = useState<CommissionRule[]>(initial.commissionRules);
  const [promotions, setPromotions] = useState<Promotion[]>(initial.promotions);
  const [banners, setBanners] = useState<BannerConfig[]>(initial.banners);
  const [alerts, setAlerts] = useState<PriceAlert[]>(initial.alerts);
  const [user, setUser] = useState<UserProfile>(initial.user);

  const [catalogPreset, setCatalogPreset] = useState<CatalogPreset>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<EditorialArticle | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const currency = user.currency;

  const setCurrency = (c: Currency) => {
    setUser((prev) => ({ ...prev, currency: c }));
  };

  useEffect(() => {
    safeSave<PersistedState>(STORAGE_KEY, {
      genderPref,
      sizeSystem,
      products,
      favorites,
      cart,
      offers,
      orders,
      authCases,
      disputes,
      commissionRules,
      promotions,
      banners,
      alerts,
      user,
    });
  }, [
    genderPref,
    sizeSystem,
    products,
    favorites,
    cart,
    offers,
    orders,
    authCases,
    disputes,
    commissionRules,
    promotions,
    banners,
    alerts,
    user,
  ]);

  const pushToast = (message: string, type: Toast['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const openCatalogWith = (preset: CatalogPreset) => {
    setCatalogPreset(preset);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      pushToast(exists ? 'Retiré de vos favoris' : 'Ajouté à vos favoris', 'info');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (productId: string, flow: ShippingFlow, agreedPriceEur?: number) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.productId === productId);
      if (exists) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, flow, agreedPriceEur: agreedPriceEur ?? item.agreedPriceEur } : item
        );
      }
      return [...prev, { productId, flow, agreedPriceEur }];
    });
    pushToast('Article ajouté au panier');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const updateCartFlow = (productId: string, flow: ShippingFlow) => {
    setCart((prev) => prev.map((item) => (item.productId === productId ? { ...item, flow } : item)));
  };

  const clearCart = () => setCart([]);

  const createOffer = (productId: string, amountEur: number, message?: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const newOffer: Offer = {
      id: `off-${Date.now()}`,
      productId,
      buyerName: user.name,
      sellerName: product.seller.name,
      amountEur,
      lastBy: 'buyer',
      status: 'en_attente',
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      message,
    };
    setOffers((prev) => [newOffer, ...prev]);
    pushToast('Offre transmise au vendeur');
  };

  const counterOffer = (offerId: string, amountEur: number) => {
    setOffers((prev) =>
      prev.map((o) =>
        o.id === offerId
          ? {
              ...o,
              counterAmountEur: amountEur,
              status: 'contre_offre',
              lastBy: 'seller',
              expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            }
          : o
      )
    );
    pushToast('Contre-offre enregistrée');
  };

  const respondOffer = (offerId: string, action: 'accept' | 'decline') => {
    const offer = offers.find((o) => o.id === offerId);
    setOffers((prev) =>
      prev.map((o) =>
        o.id === offerId ? { ...o, status: action === 'accept' ? 'acceptee' : 'refusee' } : o
      )
    );
    if (action === 'accept' && offer) {
      const agreed = offer.counterAmountEur ?? offer.amountEur;
      addToCart(offer.productId, 'authenticated', agreed);
      pushToast('Offre acceptée — article ajouté au panier au prix convenu');
    } else {
      pushToast('Offre refusée', 'info');
    }
  };

  const createProduct = (data: Omit<Product, 'id' | 'createdAt' | 'seller'>) => {
    const newProduct: Product = {
      ...data,
      id: `ol-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      seller: {
        id: 'sel-me',
        name: user.name,
        type: user.role === 'pro' ? 'pro' : 'particulier',
        country: user.country,
        rating: 5.0,
        salesCount: 0,
        verified: user.kycStatus === 'verifie',
      },
    };
    setProducts((prev) => [newProduct, ...prev]);
    pushToast(
      data.status === 'draft'
        ? 'Brouillon sauvegardé dans votre compte'
        : 'Annonce envoyée en modération (visible dans Back-office)'
    );
  };

  const publishDraft = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, status: 'pending_moderation' } : p))
    );
    pushToast('Brouillon soumis à la modération');
  };

  const moderateProduct = (productId: string, approve: boolean) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, status: approve ? 'live' : 'draft' } : p))
    );
    pushToast(approve ? 'Annonce approuvée et mise en ligne' : 'Annonce renvoyée en brouillon', approve ? 'success' : 'info');
  };

  const toggleEditorPick = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isEditorPick: !p.isEditorPick } : p))
    );
    pushToast('Sélection Coup de cœur mise à jour');
  };

  const checkoutOrder = ({
    promoCode,
    useReferral,
    paymentMethod,
    country,
  }: {
    promoCode?: string;
    useReferral?: boolean;
    paymentMethod: string;
    country: string;
  }) => {
    const promo = promoCode
      ? promotions.find((p) => p.active && p.code.toUpperCase() === promoCode.trim().toUpperCase())
      : undefined;
    const referralPromo = useReferral ? promotions.find((p) => p.active && p.type === 'parrainage') : undefined;

    const createdOrders: Order[] = [];
    const newAuthCases: AuthCase[] = [];

    cart.forEach((item, idx) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return;
      const basePrice = item.agreedPriceEur ?? product.priceEur;
      const fees = computeFeeBreakdown(basePrice, product.seller.type, currency, item.flow, commissionRules);
      const shippingTax = estimateTaxAndDuty(basePrice, product.shipFromCountry, country);
      const promoPercent = (promo?.percent ?? 0) + (referralPromo?.percent ?? 0);
      const discountEur = Math.round((basePrice * promoPercent) / 100);
      const totalEur = Math.max(
        0,
        basePrice + fees.buyerFeeEur + fees.authFeeEur + shippingTax.shippingEur + shippingTax.taxEur + shippingTax.dutyEur - discountEur
      );
      const orderId = `OLV-${Math.floor(1000 + Math.random() * 8999)}-${idx + 1}`;
      const order: Order = {
        id: orderId,
        productId: product.id,
        productTitle: product.title,
        brand: product.brand,
        image: product.images[0],
        sellerName: product.seller.name,
        flow: item.flow,
        priceEur: basePrice,
        buyerFeeEur: fees.buyerFeeEur,
        authFeeEur: fees.authFeeEur,
        shippingEur: shippingTax.shippingEur,
        taxEur: shippingTax.taxEur,
        dutyEur: shippingTax.dutyEur,
        discountEur,
        totalEur,
        currency,
        country,
        paymentMethod,
        escrowStatus: 'bloque',
        trackingStatus: item.flow === 'authenticated' ? 'en_authentification' : 'envoye_vendeur',
        trackingNumber: `OLV-${country}-${Math.floor(100000 + Math.random() * 899999)}`,
        authStatus: item.flow === 'authenticated' ? 'en_attente' : undefined,
        disputeStatus: 'aucun',
        createdAt: new Date().toISOString(),
      };
      createdOrders.push(order);

      if (item.flow === 'authenticated') {
        newAuthCases.push({
          id: `AC-${Math.floor(3000 + Math.random() * 6999)}`,
          orderId,
          productId: product.id,
          productTitle: product.title,
          brand: product.brand,
          image: product.images[0],
          sellerName: product.seller.name,
          status: 'en_attente',
          expert1Done: false,
          expert1Notes: '',
          expert2Done: false,
          expert2Notes: '',
          slaBusinessDays: 2,
          updatedAt: new Date().toISOString(),
        });
      }
    });

    if (createdOrders.length > 0) {
      setOrders((prev) => [...createdOrders, ...prev]);
      if (newAuthCases.length > 0) {
        setAuthCases((prev) => [...newAuthCases, ...prev]);
      }
      if (useReferral) {
        setUser((prev) => ({ ...prev, referralCreditsUsed: true }));
      }
      setCart([]);
      pushToast('Paiement 3-D Secure simulé validé — fonds placés en séquestre');
    }
    return createdOrders;
  };

  const openDispute = (orderId: string, reason: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, disputeStatus: 'ouvert', disputeReason: reason } : o))
    );
    const dispute: Dispute = {
      id: `LIT-${Math.floor(400 + Math.random() * 599)}`,
      orderId,
      productTitle: order.productTitle,
      buyerName: user.name,
      reason,
      status: 'ouvert',
      createdAt: new Date().toISOString(),
    };
    setDisputes((prev) => [dispute, ...prev]);
    pushToast('Litige ouvert — le support va examiner le dossier', 'info');
  };

  const rateOrder = (orderId: string, rating: number) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, rating } : o)));
    pushToast('Merci pour votre évaluation !');
  };

  const updateAuthCase = (
    caseId: string,
    payload: { stage: 'expert1' | 'expert2' | 'final'; decision?: AuthDecisionStatus; notes?: string }
  ) => {
    const target = authCases.find((c) => c.id === caseId);
    if (!target) return;

    let nextStatus: AuthDecisionStatus = target.status;
    let expert1Done = target.expert1Done;
    let expert1Notes = target.expert1Notes;
    let expert2Done = target.expert2Done;
    let expert2Notes = target.expert2Notes;

    if (payload.stage === 'expert1') {
      expert1Done = true;
      expert1Notes = payload.notes || 'Authenticité et qualité vérifiées.';
      nextStatus = 'etape_2';
    } else if (payload.stage === 'expert2') {
      expert2Done = true;
      expert2Notes = payload.notes || 'Conformité à la description validée.';
      nextStatus = payload.decision || 'accepte';
    } else if (payload.stage === 'final' && payload.decision) {
      nextStatus = payload.decision;
      if (payload.notes) expert2Notes = payload.notes;
    }

    setAuthCases((prev) =>
      prev.map((c) =>
        c.id === caseId
          ? {
              ...c,
              status: nextStatus,
              expert1Done,
              expert1Notes,
              expert2Done,
              expert2Notes,
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== target.orderId) return o;
        if (nextStatus === 'accepte') {
          return { ...o, authStatus: 'accepte', trackingStatus: 'expedie_acheteur' };
        }
        if (nextStatus === 'refuse' || nextStatus === 'non_conforme') {
          return { ...o, authStatus: nextStatus, escrowStatus: 'rembourse' };
        }
        return { ...o, authStatus: nextStatus };
      })
    );

    pushToast(
      nextStatus === 'accepte'
        ? 'Article Accepté — expédition programmée sous 2 jours ouvrés'
        : nextStatus === 'refuse'
          ? 'Article Refusé — remboursement acheteur déclenché'
          : nextStatus === 'non_conforme'
            ? 'Article Non conforme — remboursement acheteur déclenché'
            : 'Étape d’authentification enregistrée'
    );
  };

  const resolveDispute = (disputeId: string, resolution: 'resolu_rembourse' | 'resolu_maintenu') => {
    const target = disputes.find((d) => d.id === disputeId);
    setDisputes((prev) => prev.map((d) => (d.id === disputeId ? { ...d, status: resolution } : d)));
    if (target) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === target.orderId
            ? {
                ...o,
                disputeStatus: resolution,
                escrowStatus: resolution === 'resolu_rembourse' ? 'rembourse' : 'libere',
              }
            : o
        )
      );
    }
    pushToast(
      resolution === 'resolu_rembourse'
        ? 'Litige clos — acheteur remboursé depuis le séquestre'
        : 'Litige clos — versement vendeur libéré'
    );
  };

  const updateCommissionRule = (rule: CommissionRule) => {
    setCommissionRules((prev) => prev.map((r) => (r.id === rule.id ? rule : r)));
    pushToast('Règle de commission mise à jour');
  };

  const addPromotion = (promo: Omit<Promotion, 'id'>) => {
    setPromotions((prev) => [{ ...promo, id: `pr-${Date.now()}` }, ...prev]);
    pushToast('Code promotionnel créé');
  };

  const togglePromotion = (promoId: string) => {
    setPromotions((prev) => prev.map((p) => (p.id === promoId ? { ...p, active: !p.active } : p)));
  };

  const updateBanner = (banner: BannerConfig) => {
    setBanners((prev) => prev.map((b) => (b.id === banner.id ? banner : b)));
    pushToast('Bannière mise à jour');
  };

  const addAlert = (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    setAlerts((prev) => [{ ...alert, id: `al-${Date.now()}`, createdAt: new Date().toISOString() }, ...prev]);
    pushToast('Alerte enregistrée dans votre compte');
  };

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    pushToast('Alerte supprimée', 'info');
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
    pushToast('Profil mis à jour');
  };

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGenderPref('all');
    setSizeSystem('FR');
    setProducts(INITIAL_PRODUCTS);
    setFavorites(['ol-101', 'ol-104']);
    setCart([]);
    setOffers(INITIAL_OFFERS);
    setOrders(INITIAL_ORDERS);
    setAuthCases(INITIAL_AUTH_CASES);
    setDisputes(INITIAL_DISPUTES);
    setCommissionRules(INITIAL_COMMISSION_RULES);
    setPromotions(INITIAL_PROMOTIONS);
    setBanners(INITIAL_BANNERS);
    setAlerts(INITIAL_ALERTS);
    setUser(INITIAL_USER);
    pushToast('Données de démonstration réinitialisées', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        activeTab,
        setActiveTab,
        genderPref,
        setGenderPref,
        sizeSystem,
        setSizeSystem,
        currency,
        setCurrency,
        catalogPreset,
        openCatalogWith,
        selectedProduct,
        setSelectedProduct,
        selectedArticle,
        setSelectedArticle,
        products,
        favorites,
        toggleFavorite,
        cart,
        addToCart,
        removeFromCart,
        updateCartFlow,
        clearCart,
        offers,
        createOffer,
        counterOffer,
        respondOffer,
        createProduct,
        publishDraft,
        moderateProduct,
        toggleEditorPick,
        orders,
        checkoutOrder,
        openDispute,
        rateOrder,
        authCases,
        updateAuthCase,
        disputes,
        resolveDispute,
        commissionRules,
        updateCommissionRule,
        promotions,
        addPromotion,
        togglePromotion,
        banners,
        updateBanner,
        articles: INITIAL_ARTICLES,
        closets: INITIAL_CLOSETS,
        alerts,
        addAlert,
        removeAlert,
        user,
        updateUser,
        toasts,
        pushToast,
        resetDemo,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
