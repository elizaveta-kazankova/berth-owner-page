import { useTranslations } from 'next-intl';
import { MouseEvent, ReactElement, useMemo } from 'react';
import { PaginationRequest } from '@/api/entity';
import { getReviewSortingOptions } from '@/api/review-sorting-options';
import { Button, Dropdown, DropdownItemOptions, Icon } from '@/components/ui';
import styles from './reviews-list-view.module.scss';

interface ReviewSortingProps<T extends PaginationRequest> {
  filters: Partial<T>;
  onSelect: (value: Partial<T>) => void;
}

export function ReviewSorting<T extends PaginationRequest>({ filters, onSelect }: ReviewSortingProps<T>): ReactElement {
  const translateOptions = useTranslations('shared.SHARED.REVIEW_SORTING_OPTIONS');
  const translateSorting = useTranslations('web-shared.REVIEWS_LIST_VIEW');

  const sortingOptions: Array<DropdownItemOptions & { isSelected: boolean }> = useMemo(
    () =>
      Object.entries(getReviewSortingOptions<T>((key) => translateOptions(key))).map(([key, option]) => {
        const select = (): void => onSelect(option.value);

        return {
          id: key,
          text: option.title,
          isSelected: option.isSelected(filters),
          onClick: select
        };
      }),
    [filters, onSelect, translateOptions]
  );
  const title = sortingOptions.find((option) => option.isSelected)?.text;

  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => event.preventDefault();

  return (
    <Dropdown
      items={sortingOptions}
      ariaLabel={translateSorting('TEXT_SORT')}
      trigger={
        <Button onClick={handleClick} variant='light' className={styles.sorting__trigger}>
          {title}
          <Icon name='chevron_down' className={styles.sorting__icon} />
        </Button>
      }
    />
  );
}
