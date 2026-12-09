import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CONTACT_CONFIG, type SiteContactConfig } from '../config/contact';
import { FAQS } from '../data/faqs';
import { PLATFORMS, type PlatformConfig } from '../data/platforms';
import { fetchPublicCatalog, type ManagedFaqItem } from '../services/catalogService';

interface CatalogContextValue {
  platforms: PlatformConfig[];
  faqs: ManagedFaqItem[];
  contact: SiteContactConfig;
  loadingCatalog: boolean;
  fromBackend: boolean;
  refreshCatalog: () => Promise<void>;
}

const DEFAULT_FAQS: ManagedFaqItem[] = FAQS.map((item, idx) => ({ ...item, sortOrder: idx }));

const CatalogContext = createContext<CatalogContextValue>({
  platforms: PLATFORMS,
  faqs: DEFAULT_FAQS,
  contact: CONTACT_CONFIG,
  loadingCatalog: false,
  fromBackend: false,
  refreshCatalog: async () => {},
});

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [platforms, setPlatforms] = useState<PlatformConfig[]>(PLATFORMS);
  const [faqs, setFaqs] = useState<ManagedFaqItem[]>(DEFAULT_FAQS);
  const [contact, setContact] = useState<SiteContactConfig>(CONTACT_CONFIG);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [fromBackend, setFromBackend] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      const data = await fetchPublicCatalog();
      setPlatforms(data.platforms);
      setFaqs(data.faqs);
      setContact(data.contact);
      setFromBackend(data.fromBackend);
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  return (
    <CatalogContext.Provider
      value={{
        platforms,
        faqs,
        contact,
        loadingCatalog,
        fromBackend,
        refreshCatalog,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}
