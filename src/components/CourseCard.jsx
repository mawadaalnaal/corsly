import React, { useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, fetchFavorites, removeFavorite } from '../features/favorites/favoritesSlice';
import { FaSignal, FaStar, FaEye, FaHeart, FaInfoCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Card.module.css';

const CourseCard = ({ course, isFavorite = false, isInFavoritesPage = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites.items || []);

  const [loadingAction, setLoadingAction] = useState(null);
  const [isAdded, setIsAdded] = useState(isFavorite);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [heartBump, setHeartBump] = useState(false);
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    setIsAdded(isFavorite);
  }, [isFavorite]);

  const favoriteId = useMemo(() => {
    const match = favorites.find((fav) => fav?.course?.id === course?.id);
    return match?.id;
  }, [course?.id, favorites]);

  const handleAddFavorite = async () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    setLoadingAction('add');
    await dispatch(addFavorite(course.id));
    setIsAdded(true);
    setLoadingAction(null);
    setHeartBump(true);
    window.setTimeout(() => setHeartBump(false), 280);
  };

  const handleRemoveFavorite = async () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    if (!favoriteId) return;
    setLoadingAction('remove');
    await dispatch(removeFavorite(favoriteId));
    setIsAdded(false);
    if (isInFavoritesPage) {
      dispatch(fetchFavorites());
    }
    setLoadingAction(null);
    setHeartBump(true);
    window.setTimeout(() => setHeartBump(false), 280);
  };

  const handleWatchClick = () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    navigate(`/courses/${course.id}`, { state: { course, openPlayer: true } });
  };

  const handleDetailsClick = () => {
    navigate(`/courses/${course.id}`, { state: { course } });
  };

  return (
    <div className={styles.courseCard}>
      <div className={styles.media}>
        <img src={course.poster_url} alt={course.title} className={styles.courseImage} />
        {!isInFavoritesPage && (
          <button
            type="button"
            className={`${styles.iconButton} ${isAdded ? styles.iconButtonActive : ''} ${heartBump ? styles.iconButtonBump : ''}`}
            onClick={isAdded ? handleRemoveFavorite : handleAddFavorite}
            disabled={loadingAction === 'add' || loadingAction === 'remove'}
            aria-label={isAdded ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
            title={isAdded ? 'إزالة من المفضلة' : 'مفضلة'}
          >
            <FaHeart />
          </button>
        )}
        {isInFavoritesPage && (
          <button
            type="button"
            className={`${styles.iconButton} ${styles.iconButtonDanger}`}
            onClick={handleRemoveFavorite}
            disabled={loadingAction === 'remove'}
            aria-label="حذف من المفضلة"
            title="حذف"
          >
            <FaHeart />
          </button>
        )}
      </div>
      <div className={styles.courseContent}>
        <h2 className={styles.courseTitle}>{course.title}</h2>
        <p className={styles.courseText}>{course.description}</p>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}><FaSignal /> {course.level}</span>
          <span className={styles.metaItem}><FaStar /> {course.rating}</span>
          <span className={styles.metaItem}><FaEye /> {course.views}</span>
        </div>

        <div className={styles.buttonRow}>
          <button onClick={handleWatchClick} className={styles.primaryButton}>
            <FaInfoCircle /> مشاهدة
          </button>
          <button onClick={handleDetailsClick} className={styles.secondaryButton}>
            التفاصيل
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
