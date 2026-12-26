import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
  BOOTSTRAPPED_ADMIN_EMAILS,
} from './firebase';
import { DEFAULT_SITE_SETTINGS, SEED_PRODUCTS } from '../data/seedCatalog';
import type {
  Currency,
  Inquiry,
  InquiryStatus,
  InquiryType,
  Product,
  ProductCategory,
  SiteSettings,
} from '../types';
import { slugifyProductId } from '../utils/catalog';

const VALID_CATEGORIES: ProductCategory[] = [
  'gpu',
  'cpu',
  'ram',
  'storage',
  'motherboard',
  'case',
  'cooling',
  'psu',
  'accessories',
];

function timestampToMs(value: unknown): number | undefined {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  return undefined;
}

export function isEmailBootstrappedAdmin(email?: string | null, verified?: boolean): boolean {
  if (!email || !verified) return false;
  return BOOTSTRAPPED_ADMIN_EMAILS.includes(email.toLowerCase());
}

export async function checkIsAdmin(uid: string, email?: string | null, verified?: boolean): Promise<boolean> {
  if (isEmailBootstrappedAdmin(email, verified)) {
    return true;
  }
  if (!verified) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchProducts(): Promise<{ products: Product[]; fromDatabase: boolean }> {
  try {
    const q = query(
      collection(db, 'products'),
      where('category', 'in', VALID_CATEGORIES),
      limit(100)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      // Return seed catalog for initial visual display without auto-writing on mount
      return { products: SEED_PRODUCTS, fromDatabase: false };
    }
    const items: Product[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        nameAr: String(data.nameAr ?? ''),
        brand: String(data.brand ?? ''),
        model: String(data.model ?? ''),
        category: data.category as ProductCategory,
        specs: Array.isArray(data.specs) ? data.specs.map(String) : [],
        specsAr: Array.isArray(data.specsAr) ? data.specsAr.map(String) : [],
        priceIqd: Number(data.priceIqd ?? 0),
        priceQar: Number(data.priceQar ?? 0),
        discountPercent: Number(data.discountPercent ?? 0),
        contactForPrice: Boolean(data.contactForPrice),
        isReferencePrice: Boolean(data.isReferencePrice),
        availability: data.availability ?? 'in_stock',
        imageUrl: String(data.imageUrl ?? ''),
        description: String(data.description ?? ''),
        descriptionAr: String(data.descriptionAr ?? ''),
        isBestSeller: Boolean(data.isBestSeller),
        isNewArrival: Boolean(data.isNewArrival),
        createdAtMs: timestampToMs(data.createdAt) ?? 0,
      };
    });
    return { products: items, fromDatabase: true };
  } catch {
    // Graceful fallback if rules/network prevent public read during bootstrap
    return { products: SEED_PRODUCTS, fromDatabase: false };
  }
}

export async function saveProductToDb(
  product: Omit<Product, 'id' | 'createdAtMs'>,
  existingId?: string
): Promise<string> {
  const id = existingId || `${slugifyProductId(product.brand, product.model)}-${Date.now().toString(36).slice(-4)}`;
  const ref = doc(db, 'products', id);
  const cleanSpecs = product.specs.map((s) => s.trim()).filter(Boolean).slice(0, 8);
  const cleanSpecsAr = product.specsAr.map((s) => s.trim()).filter(Boolean).slice(0, 8);

  const payload = {
    name: product.name.trim().slice(0, 160),
    nameAr: product.nameAr.trim().slice(0, 160),
    brand: product.brand.trim().slice(0, 80),
    model: product.model.trim().slice(0, 120),
    category: product.category,
    specs: cleanSpecs,
    specsAr: cleanSpecsAr,
    priceIqd: Math.max(0, Math.round(product.priceIqd)),
    priceQar: Math.max(0, Math.round(product.priceQar)),
    discountPercent: Math.min(90, Math.max(0, Math.round(product.discountPercent))),
    contactForPrice: Boolean(product.contactForPrice),
    isReferencePrice: Boolean(product.isReferencePrice),
    availability: product.availability,
    imageUrl: product.imageUrl.trim().slice(0, 600),
    description: product.description.trim().slice(0, 1500),
    descriptionAr: product.descriptionAr.trim().slice(0, 1500),
    isBestSeller: Boolean(product.isBestSeller),
    isNewArrival: Boolean(product.isNewArrival),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `products/${id}`
    );
  }
}

export async function deleteProductFromDb(productId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
  }
}

export async function seedInitialCatalogToDb(): Promise<number> {
  let count = 0;
  for (const item of SEED_PRODUCTS) {
    const ref = doc(db, 'products', item.id);
    try {
      await setDoc(ref, {
        name: item.name.slice(0, 160),
        nameAr: item.nameAr.slice(0, 160),
        brand: item.brand.slice(0, 80),
        model: item.model.slice(0, 120),
        category: item.category,
        specs: item.specs.slice(0, 8),
        specsAr: item.specsAr.slice(0, 8),
        priceIqd: item.priceIqd,
        priceQar: item.priceQar,
        discountPercent: item.discountPercent,
        contactForPrice: item.contactForPrice,
        isReferencePrice: item.isReferencePrice,
        availability: item.availability,
        imageUrl: item.imageUrl.slice(0, 600),
        description: item.description.slice(0, 1500),
        descriptionAr: item.descriptionAr.slice(0, 1500),
        isBestSeller: item.isBestSeller,
        isNewArrival: item.isNewArrival,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count += 1;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `products/${item.id}`);
    }
  }
  return count;
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'));
    if (!snap.exists()) {
      return DEFAULT_SITE_SETTINGS;
    }
    const d = snap.data();
    return {
      heroHeadlineEn: String(d.heroHeadlineEn ?? DEFAULT_SITE_SETTINGS.heroHeadlineEn),
      heroHeadlineAr: String(d.heroHeadlineAr ?? DEFAULT_SITE_SETTINGS.heroHeadlineAr),
      heroSubtitleEn: String(d.heroSubtitleEn ?? DEFAULT_SITE_SETTINGS.heroSubtitleEn),
      heroSubtitleAr: String(d.heroSubtitleAr ?? DEFAULT_SITE_SETTINGS.heroSubtitleAr),
      expansionBannerEn: String(d.expansionBannerEn ?? DEFAULT_SITE_SETTINGS.expansionBannerEn),
      expansionBannerAr: String(d.expansionBannerAr ?? DEFAULT_SITE_SETTINGS.expansionBannerAr),
      expansionLocationEn: String(d.expansionLocationEn ?? DEFAULT_SITE_SETTINGS.expansionLocationEn),
      expansionLocationAr: String(d.expansionLocationAr ?? DEFAULT_SITE_SETTINGS.expansionLocationAr),
      expansionMessageEn: String(d.expansionMessageEn ?? DEFAULT_SITE_SETTINGS.expansionMessageEn),
      expansionMessageAr: String(d.expansionMessageAr ?? DEFAULT_SITE_SETTINGS.expansionMessageAr),
      expansionOpeningDate: String(d.expansionOpeningDate ?? ''),
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function saveSiteSettingsToDb(settings: SiteSettings): Promise<void> {
  const ref = doc(db, 'settings', 'site');
  const payload = {
    heroHeadlineEn: settings.heroHeadlineEn.trim().slice(0, 200),
    heroHeadlineAr: settings.heroHeadlineAr.trim().slice(0, 200),
    heroSubtitleEn: settings.heroSubtitleEn.trim().slice(0, 400),
    heroSubtitleAr: settings.heroSubtitleAr.trim().slice(0, 400),
    expansionBannerEn: settings.expansionBannerEn.trim().slice(0, 200),
    expansionBannerAr: settings.expansionBannerAr.trim().slice(0, 200),
    expansionLocationEn: settings.expansionLocationEn.trim().slice(0, 200),
    expansionLocationAr: settings.expansionLocationAr.trim().slice(0, 200),
    expansionMessageEn: settings.expansionMessageEn.trim().slice(0, 500),
    expansionMessageAr: settings.expansionMessageAr.trim().slice(0, 500),
    expansionOpeningDate: settings.expansionOpeningDate.trim().slice(0, 40),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(ref, payload, { merge: false });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/site');
  }
}

export interface SubmitInquiryInput {
  type: InquiryType;
  fullName: string;
  email: string;
  company?: string;
  productId?: string;
  productName?: string;
  currency: Currency;
  message: string;
}

export async function submitInquiryToDb(input: SubmitInquiryInput): Promise<string> {
  const payload: Record<string, unknown> = {
    type: input.type,
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    currency: input.currency,
    message: input.message.trim().slice(0, 2000),
    status: 'new',
    createdAt: serverTimestamp(),
  };
  if (input.company?.trim()) payload.company = input.company.trim().slice(0, 160);
  if (input.productId?.trim()) payload.productId = input.productId.trim().slice(0, 128);
  if (input.productName?.trim()) payload.productName = input.productName.trim().slice(0, 180);

  try {
    const docRef = await addDoc(collection(db, 'inquiries'), payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'inquiries');
  }
}

export async function fetchInquiriesForAdmin(): Promise<Inquiry[]> {
  try {
    const q = query(
      collection(db, 'inquiries'),
      where('status', 'in', ['new', 'reviewed', 'replied']),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        type: (data.type as InquiryType) ?? 'contact',
        fullName: String(data.fullName ?? ''),
        email: String(data.email ?? ''),
        company: data.company ? String(data.company) : undefined,
        productId: data.productId ? String(data.productId) : undefined,
        productName: data.productName ? String(data.productName) : undefined,
        currency: (data.currency as Currency) ?? 'IQD',
        message: String(data.message ?? ''),
        status: (data.status as InquiryStatus) ?? 'new',
        createdAtMs: timestampToMs(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function updateInquiryStatusInDb(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
  }
}

export async function deleteInquiryFromDb(inquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `inquiries/${inquiryId}`);
  }
}
