import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCT_BY_SLUG, type Product } from '../data/products';
import { MAX_ARTWORK_FILES, MAX_ARTWORK_MB } from './format';

export interface BagLine {
  /** Unique key for product + variant combination. */
  key: string;
  slug: string;
  qty: number;
  colour?: string;
  size?: string;
  method?: string;
}

export interface BagLineView extends BagLine {
  product: Product;
  lineTotal: number | null;
}

interface BagContextValue {
  lines: BagLine[];
  items: BagLineView[];
  /** Total units in the bag (used for the header count). */
  count: number;
  /** Indicative subtotal for products that have an indicative price. */
  subtotal: number;
  addItem: (input: { slug: string; qty?: number; colour?: string; size?: string; method?: string }) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  /** Artwork files selected on product pages. Kept in memory for this browser tab only. */
  artwork: File[];
  addArtwork: (files: File[]) => { added: number; skipped: string[] };
  removeArtwork: (index: number) => void;
  clearArtwork: () => void;
}

const STORAGE_KEY = 'sp_quote_bag_v1';

const BagContext = createContext<BagContextValue | null>(null);

function lineKey(slug: string, colour?: string, size?: string, method?: string) {
  return [slug, colour || '-', size || '-', method || '-'].join('|');
}

function readStored(): BagLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is BagLine =>
          !!item &&
          typeof item === 'object' &&
          typeof (item as BagLine).slug === 'string' &&
          typeof (item as BagLine).qty === 'number' &&
          !!PRODUCT_BY_SLUG[(item as BagLine).slug],
      )
      .map((item) => ({ ...item, key: lineKey(item.slug, item.colour, item.size, item.method) }));
  } catch {
    return [];
  }
}

export function QuoteBagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>(() => (typeof window === 'undefined' ? [] : readStored()));
  const [artwork, setArtwork] = useState<File[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable in private mode — the bag still works for this session.
    }
  }, [lines]);

  const addItem = useCallback(
    (input: { slug: string; qty?: number; colour?: string; size?: string; method?: string }) => {
      const product = PRODUCT_BY_SLUG[input.slug];
      if (!product) return;
      const minimum = product.moq ?? 1;
      const requested = input.qty && input.qty > 0 ? Math.floor(input.qty) : minimum;
      const qty = Math.max(minimum, requested);
      setLines((prev) => {
        const key = lineKey(input.slug, input.colour, input.size, input.method);
        const existing = prev.find((line) => line.key === key);
        if (existing) {
          return prev.map((line) =>
            line.key === key ? { ...line, qty: line.qty + qty } : line,
          );
        }
        return [
          ...prev,
          {
            key,
            slug: input.slug,
            qty,
            colour: input.colour || undefined,
            size: input.size || undefined,
            method: input.method || undefined,
          },
        ];
      });
    },
    [],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev.map((line) => {
        if (line.key !== key) return line;
        const product = PRODUCT_BY_SLUG[line.slug];
        const minimum = product?.moq ?? 1;
        const next = Number.isFinite(qty) ? Math.floor(qty) : minimum;
        return { ...line, qty: Math.max(minimum, next) };
      }),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setLines((prev) => prev.filter((line) => line.key !== key));
  }, []);

  const clearBag = useCallback(() => setLines([]), []);

  const addArtwork = useCallback((files: File[]) => {
    const skipped: string[] = [];
    let added = 0;
    setArtwork((prev) => {
      const next = [...prev];
      files.forEach((file) => {
        if (next.length >= MAX_ARTWORK_FILES) {
          skipped.push(`${file.name} (limit of ${MAX_ARTWORK_FILES} files)`);
          return;
        }
        if (file.size > MAX_ARTWORK_MB * 1024 * 1024) {
          skipped.push(`${file.name} (over ${MAX_ARTWORK_MB} MB)`);
          return;
        }
        if (next.some((f) => f.name === file.name && f.size === file.size)) {
          return;
        }
        next.push(file);
        added += 1;
      });
      return next;
    });
    return { added, skipped };
  }, []);

  const removeArtwork = useCallback((index: number) => {
    setArtwork((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearArtwork = useCallback(() => setArtwork([]), []);

  const value = useMemo<BagContextValue>(() => {
    const items: BagLineView[] = lines
      .map((line) => {
        const product = PRODUCT_BY_SLUG[line.slug];
        if (!product) return null;
        const lineTotal = product.price != null ? product.price * line.qty : null;
        return { ...line, product, lineTotal };
      })
      .filter((item): item is BagLineView => item !== null);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + (item.lineTotal ?? 0), 0);
    return {
      lines,
      items,
      count,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearBag,
      artwork,
      addArtwork,
      removeArtwork,
      clearArtwork,
    };
  }, [lines, artwork, addItem, updateQty, removeItem, clearBag, addArtwork, removeArtwork, clearArtwork]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useQuoteBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useQuoteBag must be used inside QuoteBagProvider');
  return ctx;
}
