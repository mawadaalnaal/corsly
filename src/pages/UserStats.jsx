import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaChartBar, FaClock, FaHeart, FaPlay } from 'react-icons/fa';
import { fetchFavorites } from '../features/favorites/favoritesSlice';
import styles from '../styles/UserStats.module.css';

const STORAGE_SECONDS = 'usageSeconds';

const formatDuration = (seconds) => {
  const s = Math.max(0, Number(seconds) || 0);
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  if (hours <= 0) return `${minutes} دقيقة`;
  return `${hours} ساعة و ${minutes} دقيقة`;
};

const UserStats = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const token = useSelector((state) => state.auth.token);
  const favorites = useSelector((state) => state.favorites.items || []);

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [stats, setStats] = useState(null);

  const favoritesCount = favorites.length;
  const usageSeconds = useMemo(() => {
    const raw = localStorage.getItem(STORAGE_SECONDS);
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }, []);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    dispatch(fetchFavorites());
  }, [dispatch, navigate, token]);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setApiError('');

    fetch('http://127.0.0.1:8000/api/user/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => {
        setApiError('تعذر تحميل الإحصائيات من السيرفر حالياً.');
        setLoading(false);
      });
  }, [token]);

  const watchedCount = stats?.courses_details?.length ?? 0;
  const completedCount = stats?.completed_courses_count ?? 0;
  const understanding = stats?.average_understanding ?? null;

  if (!token) return null;

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.topBar}>
          <button type="button" className={styles.backBtn} onClick={() => navigate('/profile')}>
            <FaArrowRight /> رجوع
          </button>
          <div className={styles.heading}>
            <div className={styles.title}>إحصائياتي</div>
            <div className={styles.subtitle}>نظرة سريعة على تقدمك داخل المنصة</div>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}><FaPlay /></div>
            <div className={styles.statLabel}>كورسات تابعتها</div>
            <div className={styles.statValue}>{loading ? '...' : watchedCount}</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}><FaChartBar /></div>
            <div className={styles.statLabel}>كورسات مكتملة</div>
            <div className={styles.statValue}>{loading ? '...' : completedCount}</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}><FaHeart /></div>
            <div className={styles.statLabel}>المفضلة</div>
            <div className={styles.statValue}>{favoritesCount}</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}><FaClock /></div>
            <div className={styles.statLabel}>الوقت على الموقع</div>
            <div className={styles.statValueSmall}>{formatDuration(usageSeconds)}</div>
            <div className={styles.hint}>تقريبي على هذا الجهاز</div>
          </div>
        </div>

        {apiError ? <div className={styles.notice}>{apiError}</div> : null}

        <div className={styles.section}>
          <div className={styles.sectionTitle}>تفاصيل التقدم</div>

          {loading ? (
            <div className={styles.notice}>جار تحميل البيانات...</div>
          ) : (
            <>
              {typeof understanding === 'number' ? (
                <div className={styles.kpi}>
                  <div className={styles.kpiHeader}>
                    <div className={styles.kpiTitle}>متوسط مستوى الفهم</div>
                    <div className={styles.kpiValue}>{understanding}%</div>
                  </div>
                  <div className={styles.kpiBar}>
                    <div className={styles.kpiFill} style={{ width: `${Math.max(0, Math.min(100, understanding))}%` }} />
                  </div>
                </div>
              ) : null}

              {watchedCount <= 0 ? (
                <div className={styles.notice}>لا توجد بيانات تفصيلية حتى الآن.</div>
              ) : (
                <div className={styles.list}>
                  {stats?.courses_details?.map?.((c) => (
                    <div className={styles.row} key={c.id}>
                      <div className={styles.rowTop}>
                        <div className={styles.rowTitle}>{c.title}</div>
                        <div className={styles.rowValue}>{c.progress}%</div>
                      </div>
                      <div className={styles.rowBar}>
                        <div className={styles.rowFill} style={{ width: `${Math.max(0, Math.min(100, c.progress))}%` }} />
                      </div>
                      <div className={styles.rowMeta}>آخر نشاط: {c.last_activity}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserStats;