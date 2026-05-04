import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import {
  useGetCoursesQuery,
  useSearchCoursesQuery,
  useGetCoursesByCategoryQuery,
} from '../features/courses/coursesAPI';

import CourseCard from '../components/CourseCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

import styles from '../styles/Courses.module.css';

function debounce(func, delay) {
  let timeoutId;
  const debounced = (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
  debounced.cancel = () => {
    clearTimeout(timeoutId);
  };
  return debounced;
}

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const favorites = useSelector((state) => state.favorites.items || []);

  const debouncedSetSearch = useMemo(() => debounce((term) => setSearchTerm(term), 400), []);

  useEffect(() => {
    return () => {
      debouncedSetSearch.cancel();
    };
  }, [debouncedSetSearch]);

  const handleSearch = (term) => {
    setCategoryId('');
    debouncedSetSearch(term);
  };

  const handleCategorySelect = useCallback((id) => {
    setSearchTerm('');
    setCategoryId(id);
  }, []);

  // ================= API =================
  const { data: allCourses = [], isLoading: isLoadingAll } = useGetCoursesQuery();
  const { data: searchData = [], isLoading: isLoadingSearch } = useSearchCoursesQuery(searchTerm, { skip: !searchTerm });
  const { data: categoryData = [], isLoading: isLoadingCategory } = useGetCoursesByCategoryQuery(categoryId, { skip: !categoryId });

  // ================= DATA =================
  const courses = useMemo(() => {
    if (searchTerm) return searchData?.data ?? [];
    if (categoryId) return categoryData?.data ?? [];
    return allCourses?.data ?? [];
  }, [searchTerm, categoryId, searchData, categoryData, allCourses]);

  const favoriteCourseIds = useMemo(
    () => favorites.map(fav => fav.course.id),
    [favorites]
  );

  const isLoading = isLoadingAll || isLoadingSearch || isLoadingCategory;

  return (
    <div className={styles.container}>
      <div className={styles.filtersContainer}>

        <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearch}>
          
          {/* ✅ التصنيفات */}
          <CategoryFilter selected={categoryId} onSelect={handleCategorySelect} />

        </SearchBar>
      </div>

      {isLoading ? (
        <div className={styles.grid} aria-busy="true">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className={styles.skeletonCard}>
              <div className={styles.skeletonMedia} />
              <div className={styles.skeletonBody}>
                <div className={styles.skeletonLine} />
                <div className={`${styles.skeletonLine} ${styles.skeletonLineShort}`} />
                <div className={styles.skeletonRow}>
                  <div className={styles.skeletonPill} />
                  <div className={styles.skeletonPill} />
                  <div className={styles.skeletonPill} />
                </div>
                <div className={styles.skeletonRow}>
                  <div className={styles.skeletonButton} />
                  <div className={styles.skeletonButton} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.grid}>
          {courses?.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isFavorite={favoriteCourseIds.includes(course.id)}
              isInFavoritesPage={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default React.memo(Courses);
