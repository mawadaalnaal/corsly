import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFavorites, removeFavorite } from '../features/favorites/favoritesSlice';
import CourseCard from '../components/CourseCard';
import styles from '../styles/Courses.module.css'; 
import { useNavigate } from 'react-router-dom';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: favorites, status } = useSelector((state) => state.favorites);
  const token = useSelector((state) => state.auth.token); 

  useEffect(() => {
    
      dispatch(fetchFavorites());
    
  }, [dispatch, token, navigate]);

  const handleRemove = (favoriteId) => {
    dispatch(removeFavorite(favoriteId));
    dispatch(fetchFavorites());
  };

  return (
    <div className={styles.container}>
      {status === 'loading' && <p className={styles.loading}>جارٍ التحميل...</p>}
      {favorites.length === 0 && status === 'succeeded' && (
        <p className={styles.loading}>لا توجد كورسات في المفضلة.</p>
      )}

      <div className={styles.grid}>
        {favorites.map((fav) => (
          <div key={fav.course.id} style={{ position: 'relative' }}>
            <CourseCard
              course={fav.course}
              isFavorite={true}
              isInFavoritesPage={true}
              favoriteid={fav.id}
              onRemove={() => handleRemove(fav.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
