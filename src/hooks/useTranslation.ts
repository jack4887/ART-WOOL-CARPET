import { useStore } from '../context/StoreContext';
import {
  Language,
  t,
  translateCategory,
  translateSubcategory,
  translateMaterial,
  translateOrigin,
  translateWeavingMethod,
  translateProductName,
  translateColorGuideTitle,
  translateColorGuideDesc,
  translateRugColorTitle,
  translateRugAreaTitle,
  translateRoomAreaTitle,
  translateRoomAreaDesc,
  translateRoomAreaAdvice,
  translateBadge,
  translateProductDescription
} from '../utils/translations';

export function useTranslation() {
  const store = useStore();
  const language = store?.language || 'en';
  const setLanguage = store?.setLanguage || (() => {});

  const isRtl = language === 'ar' || language === 'ur';
  const dir: 'rtl' | 'ltr' = isRtl ? 'rtl' : 'ltr';

  const translateKey = (key: string, fallback?: string): string => {
    const res = t(key, language);
    if (res === key && fallback) return fallback;
    return res;
  };

  return {
    language,
    setLanguage,
    isRtl,
    dir,
    t: translateKey,
    translateCategory: (cat: string) => translateCategory(cat, language),
    translateSubcategory: (sub: string) => translateSubcategory(sub, language),
    translateMaterial: (mat: string) => translateMaterial(mat, language),
    translateOrigin: (orig: string) => translateOrigin(orig, language),
    translateWeavingMethod: (method: string) => translateWeavingMethod(method, language),
    translateProductName: (product: { name: string; nameAr?: string }) => translateProductName(product, language),
    translateProductDescription: (product: { description: string; descriptionAr?: string; shortDescription?: string }) => translateProductDescription(product, language),
    translateColorGuideTitle: (title: string) => translateColorGuideTitle(title, language),
    translateColorGuideDesc: (desc: string) => translateColorGuideDesc(desc, language),
    translateRugColorTitle: (title: string) => translateRugColorTitle(title, language),
    translateRugAreaTitle: (title: string) => translateRugAreaTitle(title, language),
    translateRoomAreaTitle: (title: string) => translateRoomAreaTitle(title, language),
    translateRoomAreaDesc: (desc: string) => translateRoomAreaDesc(desc, language),
    translateRoomAreaAdvice: (advice: string) => translateRoomAreaAdvice(advice, language),
    translateBadge: (badge: string) => translateBadge(badge, language)
  };
}
