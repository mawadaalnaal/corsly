import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { FaArrowRight, FaCompress, FaExpand, FaEye, FaHeart, FaInfoCircle, FaSignal, FaStar } from 'react-icons/fa';
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice';
import { useGetCoursesQuery, useCompleteCourseMutation } from '../features/courses/coursesAPI';
import styles from '../styles/CourseDetails.module.css';

const getYoutubeIdFromUrl = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = String(url).match(regExp);
  return match && match[2] && match[2].length === 11 ? match[2] : null;
};

const getYoutubePlaylistIdFromUrl = (url) => {
  if (!url) return null;
  const match = String(url).match(/[?&]list=([^&]+)/);
  return match && match[1] ? match[1] : null;
};

const getYoutubePlaylistIndexFromUrl = (url) => {
  if (!url) return null;
  const match = String(url).match(/[?&]index=([^&]+)/);
  const value = match && match[1] ? Number(match[1]) : NaN;
  return Number.isFinite(value) ? value : null;
};

const getYoutubeEmbedSrcFromUrl = (url) => {
  const videoId = getYoutubeIdFromUrl(url);
  const playlistId = getYoutubePlaylistIdFromUrl(url);
  const playlistIndex = getYoutubePlaylistIndexFromUrl(url);

  if (playlistId) {
    if (videoId) {
      const idx = playlistIndex != null ? `&index=${playlistIndex}` : '';
      return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&list=${playlistId}${idx}`;
    }
    const idx = playlistIndex != null ? `&index=${playlistIndex}` : '';
    return `https://www.youtube-nocookie.com/embed/videoseries?autoplay=1&rel=0&list=${playlistId}${idx}`;
  }

  if (videoId) {
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  }

  return null;
};

const CourseDetails = () => {
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const token = useSelector((state) => state.auth.token);
  const favorites = useSelector((state) => state.favorites.items || []);

  const { data: allCourses } = useGetCoursesQuery(undefined, { skip: !id });
  const [completeCourse, { isLoading: isGeneratingQuiz }] = useCompleteCourseMutation();

  const course = useMemo(() => {
    const fromState = location.state?.course;
    if (fromState) return fromState;

    const list = allCourses?.data ?? [];
    const numId = Number(id);
    return list.find((c) => c.id === numId || String(c.id) === String(id));
  }, [allCourses?.data, id, location.state]);

  const isFavorite = useMemo(() => {
    const courseId = course?.id;
    if (!courseId) return false;
    return favorites.some((fav) => fav.course?.id === courseId);
  }, [course?.id, favorites]);

  const favoriteId = useMemo(() => {
    const courseId = course?.id;
    if (!courseId) return undefined;
    return favorites.find((fav) => fav.course?.id === courseId)?.id;
  }, [course?.id, favorites]);

  const [actionLoading, setActionLoading] = useState(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isPlayerMaximized, setIsPlayerMaximized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerCardRef = useRef(null);

  const openPlayer = () => {
    const src = getYoutubeEmbedSrcFromUrl(course?.youtube_url);
    if (!src) {
      if (course?.youtube_url) window.open(course.youtube_url, '_blank');
      return;
    }
    setIsPlayerOpen(true);
  };

  const closePlayer = () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen();
      }
    } catch {
      undefined;
    }
    setIsPlayerOpen(false);
    setIsPlayerMaximized(false);
  };

  const togglePlayerSize = async () => {
    const el = playerCardRef.current;
    if (!el) return;

    const isInFullscreen = Boolean(document.fullscreenElement);
    if (isInFullscreen) {
      try {
        await document.exitFullscreen?.();
      } catch {
        undefined;
      }
      return;
    }

    const request = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (typeof request === 'function') {
      try {
        await request.call(el);
        return;
      } catch {
        undefined;
      }
    }

    setIsPlayerMaximized((prev) => !prev);
  };

  const handleWatch = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    openPlayer();
  };

  const handleToggleFavorite = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setActionLoading('fav');
    if (isFavorite) {
      if (favoriteId) await dispatch(removeFavorite(favoriteId));
    } else {
      await dispatch(addFavorite(course.id));
    }
    setActionLoading(null);
  };

  const handleComplete = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const response = await completeCourse(course.id).unwrap();
      if (response.quiz && response.quiz.questions && response.quiz.questions.length > 0) {
        navigate(`/quiz/${response.quiz.id}`, {
          state: { quizData: response.quiz }
        });
      } else {
        alert('تم حفظ التقدم، ولكن لم يتم العثور على أسئلة حالياً.');
      }
    } catch (err) {
      alert(err?.data?.message || 'حدث خطأ أثناء توليد الكويز');
    }
  };

  useEffect(() => {
    if (!course) return;
    if (!location.state?.openPlayer) return;
    if (!token) return;
    const src = getYoutubeEmbedSrcFromUrl(course.youtube_url);
    if (!src) return;
    setIsPlayerOpen(true);
  }, [course, location.state, token]);

  useEffect(() => {
    if (!isPlayerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closePlayer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlayerOpen]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  if (!course) {
    return (
      <div className={styles.page}>
        <div className={styles.shell}>
          <div className={styles.topBar}>
            <Link className={styles.backLink} to="/courses">
              <FaArrowRight /> رجوع
            </Link>
          </div>
          <div className={styles.emptyState}>لم يتم العثور على تفاصيل هذا الكورس.</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page} >
      {isPlayerOpen && (
        <div className={styles.playerOverlay} role="dialog" aria-modal="true" aria-label="مشاهدة الفيديو">
          <button type="button" className={styles.playerBackdrop} onClick={closePlayer} aria-label="إغلاق" />
          <div
            ref={playerCardRef}
            className={`${styles.playerCard} ${isPlayerMaximized ? styles.playerCardMaximized : ''}`}
          >
            <div className={styles.playerTopControls}>
              <button type="button" className={styles.playerIconButton} onClick={closePlayer} aria-label="إغلاق" title="إغلاق">
                ×
              </button>
              <button
                type="button"
                className={styles.playerIconButton}
                onClick={togglePlayerSize}
                aria-label={isFullscreen || isPlayerMaximized ? 'تصغير الفيديو' : 'تكبير الفيديو'}
                title={isFullscreen || isPlayerMaximized ? 'تصغير' : 'تكبير'}
              >
                {isFullscreen || isPlayerMaximized ? <FaCompress /> : <FaExpand />}
              </button>
            </div>
            <div className={styles.playerFrame}>
              <iframe
                className={styles.playerIframe}
                src={getYoutubeEmbedSrcFromUrl(course.youtube_url)}
                title={course.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
      <div className={styles.shell}>
        <div className={styles.topBar}>
          <Link className={styles.backLink} to="/courses">
            <FaArrowRight /> رجوع
          </Link>
        </div>

        <div className={styles.card}>
          <div className={styles.posterWrap}>
            <img className={styles.poster} src={course.poster_url} alt={course.title} />
          </div>

          <div className={styles.content}>
            <div className={styles.header}>
              <h1 className={styles.title}>{course.title}</h1>
              <div className={styles.actions}>
                <button className={styles.secondaryButton} type="button" onClick={handleToggleFavorite} disabled={actionLoading === 'fav'}>
                  <FaHeart /> {isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                </button>
                <button className={styles.primaryButton} type="button" onClick={handleWatch}>
                  <FaInfoCircle /> مشاهدة
                </button>
              </div>
            </div>

            <div className={styles.meta}>
              <span className={styles.chip}><FaSignal /> {course.level}</span>
              <span className={styles.chip}><FaStar /> {course.rating}</span>
              <span className={styles.chip}><FaEye /> {course.views}</span>
            </div>

            <div className={styles.section}>
              <div className={styles.sectionTitle}>الوصف</div>
              <div className={styles.description}>{course.description}</div>
            </div>

            <div className={styles.footerActions}>
              <button
   className={styles.secondaryButton}
  type="button"
  onClick={() =>
    navigate(`/courses/${course.id}/playlist`, {
      state: {
        playlistId: getYoutubePlaylistIdFromUrl(course.youtube_url),
        title: course.title
      }
    })
  }
>
 عرض قائمة التشغيل
</button>
              <button className={styles.primaryButton} type="button" onClick={handleComplete} disabled={isGeneratingQuiz}>
                {isGeneratingQuiz ? 'جاري توليد الاختبار...' : '  إنشاء اختبار'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
