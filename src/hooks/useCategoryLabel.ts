import {useTranslation} from 'react-i18next';

import {CATEGORIES} from '@/config/constants';
import {useCategoryStore} from '@/stores/useCategoryStore';

/**
 * Returns the user-visible label for a category value, resolving predefined
 * categories via i18n and custom categories from the store. Falls back to the
 * literal value if neither matches (shouldn't happen but is safe).
 */
export function useCategoryLabel(value: string | null): string {
  const {t} = useTranslation();
  const customCategories = useCategoryStore(s => s.customCategories);

  if (!value) return t('common.none');
  const predefined = CATEGORIES.find(c => c.value === value);
  if (predefined) return t(predefined.labelKey);
  const custom = customCategories.find(c => c.id === value);
  if (custom) return custom.name;
  return value;
}
