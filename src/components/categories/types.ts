import { CategoryItem } from '@/constants/categories';

export interface CategoryManagerModalProps {
  visible: boolean;
  onClose: () => void;
  categories: CategoryItem[];
  onAddCategory: (category: CategoryItem) => void;
  onRemoveCategory: (categoryId: string) => void;
}
