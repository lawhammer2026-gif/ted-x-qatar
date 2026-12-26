import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import {
  checkIsAdmin,
  deleteInquiryFromDb,
  deleteProductFromDb,
  fetchInquiriesForAdmin,
  saveProductToDb,
  saveSiteSettingsToDb,
  seedInitialCatalogToDb,
  updateInquiryStatusInDb,
} from '../lib/store';
import { CATEGORIES, IMG } from '../data/seedCatalog';
import { getCopy } from '../data/copy';
import { formatCurrency, validateProductInput } from '../utils/catalog';
import type {
  AvailabilityStatus,
  Inquiry,
  InquiryStatus,
  Language,
  Product,
  ProductCategory,
  SiteSettings,
} from '../types';

interface AdminDashboardProps {
  lang: Language;
  products: Product[];
  catalogFromDb: boolean;
  settings: SiteSettings;
  onBack: () => void;
  onRefreshCatalog: () => Promise<void>;
  onSettingsUpdated: (next: SiteSettings) => void;
}

const IMAGE_PRESETS = [
  { label: 'GPU Shot', url: IMG.gpu },
  { label: 'CPU Shot', url: IMG.cpu },
  { label: 'Motherboard', url: IMG.motherboard },
  { label: 'RAM & NVMe', url: IMG.ramStorage },
  { label: 'Case / Cooling / PSU', url: IMG.caseCooling },
  { label: 'Workstation Rig', url: IMG.hero },
];

interface DraftProduct {
  name: string;
  nameAr: string;
  brand: string;
  model: string;
  category: ProductCategory;
  specsText: string;
  specsArText: string;
  priceIqd: number;
  priceQar: number;
  discountPercent: number;
  contactForPrice: boolean;
  isReferencePrice: boolean;
  availability: AvailabilityStatus;
  imageUrl: string;
  description: string;
  descriptionAr: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
}

const EMPTY_DRAFT: DraftProduct = {
  name: '',
  nameAr: '',
  brand: '',
  model: '',
  category: 'gpu',
  specsText: '',
  specsArText: '',
  priceIqd: 0,
  priceQar: 0,
  discountPercent: 0,
  contactForPrice: false,
  isReferencePrice: false,
  availability: 'in_stock',
  imageUrl: IMG.gpu,
  description: '',
  descriptionAr: '',
  isBestSeller: false,
  isNewArrival: true,
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  products,
  catalogFromDb,
  settings,
  onBack,
  onRefreshCatalog,
  onSettingsUpdated,
}) => {
  const t = getCopy(lang);
  const isAr = lang === 'ar';

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<'products' | 'inquiries' | 'settings'>('products');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Product editor state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<DraftProduct>(EMPTY_DRAFT);

  // Inquiries state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        setCheckingRole(true);
        const allowed = await checkIsAdmin(
          currentUser.uid,
          currentUser.email,
          currentUser.emailVerified
        );
        setIsAdmin(allowed);
        setCheckingRole(false);
      } else {
        setIsAdmin(false);
        setCheckingRole(false);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (isAdmin && tab === 'inquiries') {
      loadInquiries();
    }
  }, [isAdmin, tab]);

  const loadInquiries = async () => {
    setLoadingInquiries(true);
    setActionError(null);
    try {
      const list = await fetchInquiriesForAdmin();
      setInquiries(list);
    } catch {
      setActionError('Could not load inquiries from Firestore.');
    } finally {
      setLoadingInquiries(false);
    }
  };

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Sign-in was canceled or blocked.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setInquiries([]);
  };

  const flashSuccess = (msg: string) => {
    setStatusMessage(msg);
    setActionError(null);
    window.setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleSeedCatalog = async () => {
    setBusy(true);
    setActionError(null);
    try {
      const count = await seedInitialCatalogToDb();
      await onRefreshCatalog();
      flashSuccess(`Loaded ${count} catalog items into Firestore.`);
    } catch {
      setActionError('Failed to seed catalog. Verify admin permissions and try again.');
    } finally {
      setBusy(false);
    }
  };

  const openNewProduct = () => {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
    setEditorOpen(true);
    setActionError(null);
  };

  const openEditProduct = (p: Product) => {
    setEditingId(p.id);
    setDraft({
      name: p.name,
      nameAr: p.nameAr,
      brand: p.brand,
      model: p.model,
      category: p.category,
      specsText: p.specs.join('\n'),
      specsArText: p.specsAr.join('\n'),
      priceIqd: p.priceIqd,
      priceQar: p.priceQar,
      discountPercent: p.discountPercent,
      contactForPrice: p.contactForPrice,
      isReferencePrice: p.isReferencePrice,
      availability: p.availability,
      imageUrl: p.imageUrl,
      description: p.description,
      descriptionAr: p.descriptionAr,
      isBestSeller: p.isBestSeller,
      isNewArrival: p.isNewArrival,
    });
    setEditorOpen(true);
    setActionError(null);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    const check = validateProductInput({
      name: draft.name,
      nameAr: draft.nameAr,
      brand: draft.brand,
      model: draft.model,
      priceIqd: Number(draft.priceIqd),
      priceQar: Number(draft.priceQar),
      discountPercent: Number(draft.discountPercent),
      imageUrl: draft.imageUrl,
    });
    if (!check.valid) {
      setActionError(check.error);
      return;
    }

    setBusy(true);
    try {
      await saveProductToDb(
        {
          name: draft.name,
          nameAr: draft.nameAr,
          brand: draft.brand,
          model: draft.model,
          category: draft.category,
          specs: draft.specsText.split('\n').map((s) => s.trim()).filter(Boolean),
          specsAr: draft.specsArText.split('\n').map((s) => s.trim()).filter(Boolean),
          priceIqd: Number(draft.priceIqd),
          priceQar: Number(draft.priceQar),
          discountPercent: Number(draft.discountPercent),
          contactForPrice: draft.contactForPrice,
          isReferencePrice: draft.isReferencePrice,
          availability: draft.availability,
          imageUrl: draft.imageUrl,
          description: draft.description,
          descriptionAr: draft.descriptionAr,
          isBestSeller: draft.isBestSeller,
          isNewArrival: draft.isNewArrival,
        },
        editingId ?? undefined
      );
      await onRefreshCatalog();
      setEditorOpen(false);
      flashSuccess(editingId ? 'Product updated.' : 'Product added.');
    } catch {
      setActionError('Failed to save product. Check input bounds and permissions.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    setBusy(true);
    setActionError(null);
    try {
      await deleteProductFromDb(id);
      await onRefreshCatalog();
      flashSuccess('Product removed.');
    } catch {
      setActionError('Could not delete product.');
    } finally {
      setBusy(false);
    }
  };

  const handleInquiryStatus = async (id: string, status: InquiryStatus) => {
    try {
      await updateInquiryStatusInDb(id, status);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      flashSuccess('Inquiry status updated.');
    } catch {
      setActionError('Could not update inquiry status.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteInquiryFromDb(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      flashSuccess('Inquiry deleted.');
    } catch {
      setActionError('Could not delete inquiry.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setActionError(null);
    try {
      await saveSiteSettingsToDb(settingsDraft);
      onSettingsUpdated(settingsDraft);
      flashSuccess(t.admin.settingsSaved);
    } catch {
      setActionError('Failed to save site settings.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#05070C] py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.admin.backToSite}</span>
            </button>
            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              {t.admin.title}
            </h1>
            <p className="mt-1 text-sm text-slate-400">{t.admin.subtitle}</p>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400" dir="ltr">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-rose-500/50 hover:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.admin.signOutBtn}</span>
              </button>
            </div>
          )}
        </div>

        {/* Auth Gate */}
        {!authReady || checkingRole ? (
          <div className="py-20 text-center text-sm text-slate-400">Loading...</div>
        ) : !user ? (
          <div className="mx-auto mt-14 max-w-md rounded-2xl border border-slate-800 bg-[#0A1120] p-8 text-center">
            <h2 className="font-display text-xl font-bold text-white">{t.admin.signInTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{t.admin.signInDesc}</p>
            {authError && (
              <p className="mt-4 text-xs text-rose-400" role="alert">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="mt-6 cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              <span>{t.admin.signInBtn}</span>
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto mt-14 max-w-md rounded-2xl border border-rose-500/30 bg-[#0A1120] p-8 text-center">
            <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" />
            <h2 className="mt-4 font-display text-xl font-bold text-white">
              {t.admin.unauthorizedTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t.admin.unauthorizedDesc}</p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 cursor-pointer rounded-lg border border-slate-700 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.admin.signOutBtn}
            </button>
          </div>
        ) : (
          <div className="mt-8">
            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2" role="tablist">
                {(['products', 'inquiries', 'settings'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={tab === k}
                    onClick={() => setTab(k)}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      tab === k
                        ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                        : 'border-slate-800 bg-[#0A1120] text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.admin.tabs[k]}
                  </button>
                ))}
              </div>

              {tab === 'products' && (
                <div className="flex flex-wrap items-center gap-2">
                  {!catalogFromDb && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSeedCatalog}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 disabled:opacity-50"
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>{t.admin.seedBtn}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={openNewProduct}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{t.admin.addProduct}</span>
                  </button>
                </div>
              )}
            </div>

            {statusMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {actionError && (
              <div className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                {actionError}
              </div>
            )}

            {/* PRODUCTS TAB */}
            {tab === 'products' && (
              <div className="mt-6">
                {!catalogFromDb && (
                  <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                    Database collection is currently empty — previewing local reference catalog. Click “{t.admin.seedBtn}” to save these items into Firestore for live editing.
                  </p>
                )}

                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0A1120]">
                  <table className="w-full min-w-[780px] border-collapse text-start text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="p-3.5 text-start font-semibold">Product</th>
                        <th className="p-3.5 text-start font-semibold">Category</th>
                        <th className="p-3.5 text-start font-semibold">IQD</th>
                        <th className="p-3.5 text-start font-semibold">QAR</th>
                        <th className="p-3.5 text-start font-semibold">Discount</th>
                        <th className="p-3.5 text-start font-semibold">Stock</th>
                        <th className="p-3.5 text-end font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-200">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-900/50">
                          <td className="p-3.5">
                            <div className="font-semibold text-white">
                              {isAr ? p.nameAr : p.name}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {p.brand} · {p.model}
                            </div>
                          </td>
                          <td className="p-3.5 uppercase text-slate-400">{p.category}</td>
                          <td className="p-3.5 font-mono-tech">
                            {p.contactForPrice ? 'Contact' : formatCurrency(p.priceIqd, 'IQD')}
                          </td>
                          <td className="p-3.5 font-mono-tech">
                            {p.contactForPrice ? 'Contact' : formatCurrency(p.priceQar, 'QAR')}
                          </td>
                          <td className="p-3.5 font-mono-tech">{p.discountPercent}%</td>
                          <td className="p-3.5">{t.catalog.availability[p.availability]}</td>
                          <td className="p-3.5 text-end">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditProduct(p)}
                                aria-label={`Edit ${p.name}`}
                                className="cursor-pointer rounded p-1.5 text-slate-300 hover:bg-slate-800 hover:text-sky-300"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                disabled={!catalogFromDb || busy}
                                aria-label={`Delete ${p.name}`}
                                className="cursor-pointer rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400 disabled:opacity-40"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Product Editor Modal */}
                {editorOpen && (
                  <div
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                  >
                    <form
                      onSubmit={handleSaveProduct}
                      className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0A1120] p-6 sm:p-7"
                    >
                      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                        <h2 className="font-display text-lg font-bold text-white">
                          {editingId ? t.admin.editProduct : t.admin.addProduct}
                        </h2>
                        <button
                          type="button"
                          onClick={() => setEditorOpen(false)}
                          className="cursor-pointer rounded p-1 text-slate-400 hover:text-white"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                        <div>
                          <label className="text-slate-300">Product Name (EN)</label>
                          <input
                            required
                            value={draft.name}
                            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Product Name (AR)</label>
                          <input
                            required
                            dir="rtl"
                            value={draft.nameAr}
                            onChange={(e) => setDraft({ ...draft, nameAr: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Brand</label>
                          <input
                            required
                            value={draft.brand}
                            onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Model</label>
                          <input
                            required
                            value={draft.model}
                            onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Category</label>
                          <select
                            value={draft.category}
                            onChange={(e) =>
                              setDraft({ ...draft, category: e.target.value as ProductCategory })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          >
                            {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.labelEn}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-slate-300">Availability</label>
                          <select
                            value={draft.availability}
                            onChange={(e) =>
                              setDraft({
                                ...draft,
                                availability: e.target.value as AvailabilityStatus,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          >
                            <option value="in_stock">In Stock</option>
                            <option value="pre_order">Pre-order</option>
                            <option value="out_of_stock">Out of Stock</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-slate-300">Price (IQD)</label>
                          <input
                            type="number"
                            min={0}
                            value={draft.priceIqd}
                            onChange={(e) =>
                              setDraft({ ...draft, priceIqd: Number(e.target.value) })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 font-mono-tech text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Price (QAR)</label>
                          <input
                            type="number"
                            min={0}
                            value={draft.priceQar}
                            onChange={(e) =>
                              setDraft({ ...draft, priceQar: Number(e.target.value) })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 font-mono-tech text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Discount (%)</label>
                          <input
                            type="number"
                            min={0}
                            max={90}
                            value={draft.discountPercent}
                            onChange={(e) =>
                              setDraft({ ...draft, discountPercent: Number(e.target.value) })
                            }
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 font-mono-tech text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Image URL (or select preset below)</label>
                          <input
                            value={draft.imageUrl}
                            onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {IMAGE_PRESETS.map((preset) => (
                              <button
                                key={preset.label}
                                type="button"
                                onClick={() => setDraft({ ...draft, imageUrl: preset.url })}
                                className="cursor-pointer rounded border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300 hover:border-sky-400 hover:text-white"
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="sm:col-span-2 flex flex-wrap gap-5 pt-2">
                          <label className="flex items-center gap-2 text-slate-300">
                            <input
                              type="checkbox"
                              checked={draft.contactForPrice}
                              onChange={(e) =>
                                setDraft({ ...draft, contactForPrice: e.target.checked })
                              }
                            />
                            Contact for Latest Price
                          </label>
                          <label className="flex items-center gap-2 text-slate-300">
                            <input
                              type="checkbox"
                              checked={draft.isReferencePrice}
                              onChange={(e) =>
                                setDraft({ ...draft, isReferencePrice: e.target.checked })
                              }
                            />
                            Mark as Reference Price
                          </label>
                          <label className="flex items-center gap-2 text-slate-300">
                            <input
                              type="checkbox"
                              checked={draft.isBestSeller}
                              onChange={(e) =>
                                setDraft({ ...draft, isBestSeller: e.target.checked })
                              }
                            />
                            Best Seller
                          </label>
                          <label className="flex items-center gap-2 text-slate-300">
                            <input
                              type="checkbox"
                              checked={draft.isNewArrival}
                              onChange={(e) =>
                                setDraft({ ...draft, isNewArrival: e.target.checked })
                              }
                            />
                            New Arrival
                          </label>
                        </div>

                        <div>
                          <label className="text-slate-300">Specs EN (one per line, max 8)</label>
                          <textarea
                            rows={4}
                            value={draft.specsText}
                            onChange={(e) => setDraft({ ...draft, specsText: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Specs AR (one per line, max 8)</label>
                          <textarea
                            rows={4}
                            dir="rtl"
                            value={draft.specsArText}
                            onChange={(e) => setDraft({ ...draft, specsArText: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Description (EN)</label>
                          <textarea
                            rows={3}
                            value={draft.description}
                            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="text-slate-300">Description (AR)</label>
                          <textarea
                            rows={3}
                            dir="rtl"
                            value={draft.descriptionAr}
                            onChange={(e) => setDraft({ ...draft, descriptionAr: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-white"
                          />
                        </div>
                      </div>

                      <div className="mt-6 flex justify-end gap-3 border-t border-slate-800 pt-4">
                        <button
                          type="button"
                          onClick={() => setEditorOpen(false)}
                          className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
                        >
                          {t.admin.cancel}
                        </button>
                        <button
                          type="submit"
                          disabled={busy}
                          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
                        >
                          <Save className="h-3.5 w-3.5" />
                          <span>{t.admin.saveProduct}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* INQUIRIES TAB */}
            {tab === 'inquiries' && (
              <div className="mt-6">
                {loadingInquiries ? (
                  <p className="py-12 text-center text-sm text-slate-400">Loading inquiries...</p>
                ) : inquiries.length === 0 ? (
                  <div className="rounded-xl border border-slate-800 bg-[#0A1120] p-12 text-center text-sm text-slate-400">
                    {t.admin.noInquiries}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl border border-slate-800 bg-[#0A1120] p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-semibold uppercase text-sky-400">
                                {inq.type}
                              </span>
                              <span className="text-slate-600">·</span>
                              <span className="font-mono-tech text-slate-400">{inq.currency}</span>
                              {inq.productName && (
                                <>
                                  <span className="text-slate-600">·</span>
                                  <span className="text-slate-300">{inq.productName}</span>
                                </>
                              )}
                            </div>
                            <h3 className="mt-1 font-display text-base font-semibold text-white">
                              {inq.fullName}
                              {inq.company && (
                                <span className="ms-2 text-xs font-normal text-slate-400">
                                  ({inq.company})
                                </span>
                              )}
                            </h3>
                            <a
                              href={`mailto:${inq.email}`}
                              className="mt-1 inline-flex items-center gap-1.5 font-mono-tech text-xs text-sky-300 hover:text-sky-200"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>{inq.email}</span>
                            </a>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={inq.status}
                              aria-label={`Status for inquiry from ${inq.fullName}`}
                              onChange={(e) =>
                                handleInquiryStatus(inq.id, e.target.value as InquiryStatus)
                              }
                              className="rounded-lg border border-slate-700 bg-[#060B15] px-2.5 py-1.5 text-xs text-white"
                            >
                              <option value="new">New</option>
                              <option value="reviewed">Reviewed</option>
                              <option value="replied">Replied</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq.id)}
                              aria-label={`Delete inquiry from ${inq.fullName}`}
                              className="cursor-pointer rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                          {inq.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SETTINGS TAB */}
            {tab === 'settings' && (
              <form
                onSubmit={handleSaveSettings}
                className="mt-6 space-y-6 rounded-2xl border border-slate-800 bg-[#0A1120] p-6 sm:p-8 text-xs"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-medium text-slate-300">Hero Headline (EN)</label>
                    <input
                      required
                      value={settingsDraft.heroHeadlineEn}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroHeadlineEn: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-300">Hero Headline (AR)</label>
                    <input
                      required
                      dir="rtl"
                      value={settingsDraft.heroHeadlineAr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroHeadlineAr: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-300">Hero Supporting Text (EN)</label>
                    <textarea
                      rows={3}
                      required
                      value={settingsDraft.heroSubtitleEn}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroSubtitleEn: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-300">Hero Supporting Text (AR)</label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      required
                      value={settingsDraft.heroSubtitleAr}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, heroSubtitleAr: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-6">
                  <h3 className="font-display text-base font-semibold text-white">
                    Iraq Expansion Announcement (Baghdad — Al-Karrada)
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="font-medium text-slate-300">Banner Title (EN)</label>
                      <input
                        required
                        value={settingsDraft.expansionBannerEn}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, expansionBannerEn: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-slate-300">Banner Title (AR)</label>
                      <input
                        required
                        dir="rtl"
                        value={settingsDraft.expansionBannerAr}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, expansionBannerAr: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-slate-300">Highlight Line (EN)</label>
                      <input
                        required
                        value={settingsDraft.expansionLocationEn}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            expansionLocationEn: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-slate-300">Highlight Line (AR)</label>
                      <input
                        required
                        dir="rtl"
                        value={settingsDraft.expansionLocationAr}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            expansionLocationAr: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-slate-300">Announcement Message (EN)</label>
                      <textarea
                        rows={3}
                        required
                        value={settingsDraft.expansionMessageEn}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, expansionMessageEn: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-slate-300">Announcement Message (AR)</label>
                      <textarea
                        rows={3}
                        dir="rtl"
                        required
                        value={settingsDraft.expansionMessageAr}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, expansionMessageAr: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div className="sm:col-span-2 max-w-sm">
                      <label className="font-medium text-slate-300">
                        Confirmed Opening Date (Optional — leave empty for “Coming Soon / TBD”)
                      </label>
                      <input
                        type="date"
                        value={settingsDraft.expansionOpeningDate}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            expansionOpeningDate: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B15] px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end border-t border-slate-800 pt-5">
                  <button
                    type="submit"
                    disabled={busy}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    <span>{t.admin.saveSettings}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </main>
  );
};
