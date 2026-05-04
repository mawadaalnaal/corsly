import React from 'react';
import { useGetCategoriesQuery } from '../features/categories/categoriesAPI';
import { FaFilter } from 'react-icons/fa';
import styles from '../styles/CategoryFilter.module.css';

const CategoryFilter = ({ onSelect, selected }) => {
  const { data, isLoading } = useGetCategoriesQuery();

  const categories = data?.data || [];

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterIcon} aria-hidden="true">
        <FaFilter />
      </div>
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className={styles.select}
      >
        <option value="">كل التصنيفات</option>

        {isLoading
          ? <option>جارٍ التحميل...</option>
          : categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))
        }
      </select>
    </div>
  );
};

export default CategoryFilter;
