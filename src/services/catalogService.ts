import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { CONTACT_CONFIG, type SiteContactConfig } from '../config/contact';
import { FAQS, type FaqItem } from '../data/faqs';
import { PLATFORMS, type PlatformConfig, type PlatformProblem } from '../data/platforms';

export interface ManagedFaqItem extends FaqItem {
  sortOrder: number;
}

function normalizeProblems(raw: unknown): PlatformProblem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      id: String(item.id ?? `prob-${idx + 1}`),
      title: String(item.title ?? '').trim(),
      summary: String(item.summary ?? '').trim(),
      preparationTip: String(item.preparationTip ?? '').trim(),
    }))
    .filter((p) => p.title.length > 0);
}

function mapPlatformDoc(id: string, data: Record<string, unknown>): PlatformConfig {
  return {
    id,
    name: String(data.name ?? id),
    tagline: String(data.tagline ?? ''),
    description: String(data.description ?? ''),
    accentColor: String(data.accentColor ?? '#145BFF'),
    glowRgba: String(data.glowRgba ?? 'rgba(20, 91, 255, 0.25)'),
    helpScope: String(data.helpScope ?? ''),
    iconKey: String(data.iconKey ?? id),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    active: data.active !== false,
    problems: normalizeProblems(data.problems),
  };
}

export async function fetchPublicCatalog(): Promise<{
  platforms: PlatformConfig[];
  faqs: ManagedFaqItem[];
  contact: SiteContactConfig;
  fromBackend: boolean;
}> {
  let platforms = PLATFORMS;
  let faqs: ManagedFaqItem[] = FAQS.map((item, idx) => ({ ...item, sortOrder: idx }));
  let contact: SiteContactConfig = { ...CONTACT_CONFIG };
  let fromBackend = false;

  try {
    const pQuery = query(
      collection(db, 'managed_platforms'),
      where('active', '==', true),
      limit(30)
    );
    const fQuery = query(
      collection(db, 'managed_faqs'),
      where('sortOrder', '>=', 0),
      limit(50)
    );
    const contactRef = doc(db, 'site_settings', 'contact');

    const [pSnap, fSnap, cSnap] = await Promise.all([
      getDocs(pQuery).catch(() => null),
      getDocs(fQuery).catch(() => null),
      getDoc(contactRef).catch(() => null),
    ]);

    if (pSnap && !pSnap.empty) {
      platforms = pSnap.docs
        .map((snap) => mapPlatformDoc(snap.id, snap.data()))
        .sort((a, b) => a.sortOrder - b.sortOrder);
      fromBackend = true;
    }

    if (fSnap && !fSnap.empty) {
      faqs = fSnap.docs
        .map((snap) => {
          const data = snap.data();
          return {
            id: snap.id,
            question: String(data.question ?? ''),
            answer: String(data.answer ?? ''),
            category: (data.category as FaqItem['category']) ?? 'Service',
            sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
          };
        })
        .sort((a, b) => a.sortOrder - b.sortOrder);
      fromBackend = true;
    }

    if (cSnap && cSnap.exists()) {
      const d = cSnap.data();
      contact = {
        WHATSAPP_NUMBER: String(d.whatsappNumber ?? CONTACT_CONFIG.WHATSAPP_NUMBER),
        PHONE_NUMBER: String(d.phoneNumber ?? CONTACT_CONFIG.PHONE_NUMBER),
        INSTAGRAM_URL: String(d.instagramUrl ?? CONTACT_CONFIG.INSTAGRAM_URL),
        TIKTOK_URL: String(d.tiktokUrl ?? CONTACT_CONFIG.TIKTOK_URL),
        FACEBOOK_URL: String(d.facebookUrl ?? CONTACT_CONFIG.FACEBOOK_URL),
        YOUTUBE_URL: String(d.youtubeUrl ?? CONTACT_CONFIG.YOUTUBE_URL),
        SNAPCHAT_URL: String(d.snapchatUrl ?? CONTACT_CONFIG.SNAPCHAT_URL),
      };
    }
  } catch {
    // Graceful fallback to bundled defaults if offline or uninitialized
  }

  return { platforms, faqs, contact, fromBackend };
}

export async function fetchAllPlatformsForAdmin(): Promise<PlatformConfig[]> {
  try {
    const snap = await getDocs(query(collection(db, 'managed_platforms'), limit(40)));
    if (snap.empty) {
      return [];
    }
    return snap.docs
      .map((d) => mapPlatformDoc(d.id, d.data()))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'managed_platforms');
  }
}

export async function fetchAllFaqsForAdmin(): Promise<ManagedFaqItem[]> {
  try {
    const snap = await getDocs(query(collection(db, 'managed_faqs'), limit(50)));
    if (snap.empty) {
      return [];
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          question: String(data.question ?? ''),
          answer: String(data.answer ?? ''),
          category: (data.category as FaqItem['category']) ?? 'Service',
          sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
        };
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'managed_faqs');
  }
}

export async function seedDefaultCatalogToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const p of PLATFORMS) {
      batch.set(doc(db, 'managed_platforms', p.id), {
        id: p.id,
        name: p.name.slice(0, 60),
        tagline: p.tagline.slice(0, 140),
        description: p.description.slice(0, 500),
        accentColor: p.accentColor.slice(0, 24),
        glowRgba: p.glowRgba.slice(0, 64),
        helpScope: p.helpScope.slice(0, 600),
        iconKey: p.iconKey.slice(0, 32),
        sortOrder: p.sortOrder,
        active: p.active,
        problems: p.problems.slice(0, 40),
        updatedAt: serverTimestamp(),
      });
    }
    FAQS.forEach((f, idx) => {
      batch.set(doc(db, 'managed_faqs', f.id), {
        id: f.id,
        question: f.question.slice(0, 300),
        answer: f.answer.slice(0, 2000),
        category: f.category,
        sortOrder: idx,
        updatedAt: serverTimestamp(),
      });
    });
    batch.set(doc(db, 'site_settings', 'contact'), {
      whatsappNumber: CONTACT_CONFIG.WHATSAPP_NUMBER,
      phoneNumber: CONTACT_CONFIG.PHONE_NUMBER,
      instagramUrl: CONTACT_CONFIG.INSTAGRAM_URL,
      tiktokUrl: CONTACT_CONFIG.TIKTOK_URL,
      facebookUrl: CONTACT_CONFIG.FACEBOOK_URL,
      youtubeUrl: CONTACT_CONFIG.YOUTUBE_URL,
      snapchatUrl: CONTACT_CONFIG.SNAPCHAT_URL,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'managed_platforms');
  }
}

export async function upsertPlatformService(platform: PlatformConfig): Promise<void> {
  const safeId = platform.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
  const path = `managed_platforms/${safeId}`;
  try {
    await setDoc(doc(db, 'managed_platforms', safeId), {
      id: safeId,
      name: platform.name.trim().slice(0, 60),
      tagline: platform.tagline.trim().slice(0, 140),
      description: platform.description.trim().slice(0, 500),
      accentColor: platform.accentColor.trim().slice(0, 24) || '#145BFF',
      glowRgba: platform.glowRgba.trim().slice(0, 64) || 'rgba(20, 91, 255, 0.25)',
      helpScope: platform.helpScope.trim().slice(0, 600),
      iconKey: platform.iconKey.trim().slice(0, 32) || 'custom',
      sortOrder: Number.isFinite(platform.sortOrder) ? platform.sortOrder : 0,
      active: Boolean(platform.active),
      problems: platform.problems.slice(0, 40),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePlatformService(platformId: string): Promise<void> {
  const path = `managed_platforms/${platformId}`;
  try {
    await deleteDoc(doc(db, 'managed_platforms', platformId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function upsertFaqItem(faq: ManagedFaqItem): Promise<void> {
  const safeId = faq.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
  const path = `managed_faqs/${safeId}`;
  try {
    await setDoc(doc(db, 'managed_faqs', safeId), {
      id: safeId,
      question: faq.question.trim().slice(0, 300),
      answer: faq.answer.trim().slice(0, 2000),
      category: faq.category,
      sortOrder: Number.isFinite(faq.sortOrder) ? faq.sortOrder : 0,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteFaqItem(faqId: string): Promise<void> {
  const path = `managed_faqs/${faqId}`;
  try {
    await deleteDoc(doc(db, 'managed_faqs', faqId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveContactSettings(settings: SiteContactConfig): Promise<void> {
  const path = 'site_settings/contact';
  try {
    await setDoc(doc(db, 'site_settings', 'contact'), {
      whatsappNumber: settings.WHATSAPP_NUMBER.trim().slice(0, 40),
      phoneNumber: settings.PHONE_NUMBER.trim().slice(0, 40),
      instagramUrl: settings.INSTAGRAM_URL.trim().slice(0, 300),
      tiktokUrl: settings.TIKTOK_URL.trim().slice(0, 300),
      facebookUrl: settings.FACEBOOK_URL.trim().slice(0, 300),
      youtubeUrl: settings.YOUTUBE_URL.trim().slice(0, 300),
      snapchatUrl: settings.SNAPCHAT_URL.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
