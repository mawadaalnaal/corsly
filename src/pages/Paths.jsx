import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCode, FaServer, FaShieldAlt, FaMobileAlt, FaLayerGroup } from 'react-icons/fa';
import { useGetLearningPathsQuery } from '../features/paths/pathsAPI';
import styles from '../styles/Paths.module.css';

const getPathTheme = (title) => {
  const t = String(title ?? '').toLowerCase();
  if (t.includes('cyber') || t.includes('security') || t.includes('penetration')) {
    return {
      Icon: FaShieldAlt,
      label: 'Cybersecurity',
    };
  }
  if (t.includes('back') || t.includes('backend') || t.includes('server')) {
    return {
      Icon: FaServer,
      label: 'Back-End',
    };
  }
  if (t.includes('flutter') || t.includes('mobile') || t.includes('android') || t.includes('ios')) {
    return {
      Icon: FaMobileAlt,
      label: 'Mobile',
    };
  }
  if (t.includes('front') || t.includes('frontend') || t.includes('ui') || t.includes('web')) {
    return {
      Icon: FaCode,
      label: 'Front-End',
    };
  }
  return {
    Icon: FaLayerGroup,
    label: 'Path',
  };
};

const getPathRank = (title) => {
  const t = String(title ?? '').toLowerCase();
  if (t.includes('flutter') || t.includes('mobile')) return 1;
  if (t.includes('cyber') || t.includes('security') || t.includes('penetration')) return 2;
  if (t.includes('back') || t.includes('backend')) return 3;
  if (t.includes('front') || t.includes('frontend')) return 4;
  return 999;
};

const Paths = () => {
  const { data: paths, isLoading, isError } = useGetLearningPathsQuery();
  const navigate = useNavigate();

  const featuredPaths = useMemo(() => {
    if (!Array.isArray(paths)) return [];
    const sorted = [...paths].sort((a, b) => {
      const ra = getPathRank(a?.title);
      const rb = getPathRank(b?.title);
      if (ra !== rb) return ra - rb;
      return String(a?.title ?? '').localeCompare(String(b?.title ?? ''), 'ar');
    });
    return sorted.slice(0, 4);
  }, [paths]);

  return (
    <div className={styles.page} dir="rtl">
      <div className={styles.header}>
        <h1 className={styles.title}>المسارات</h1>
        <p className={styles.subtitle}>اختر مجال واحد وابدأ بخطة واضحة وخطوات مرتبة.</p>
      </div>

      <section className={styles.heroGrid} aria-label="اختيار المسار">
        {isLoading && (
          <>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className={styles.heroSkeleton} aria-hidden="true" />
            ))}
          </>
        )}

        {isError && <div className={styles.heroState}>صار خطأ أثناء جلب المسارات</div>}

        {!isLoading && !isError && featuredPaths.length === 0 && (
          <div className={styles.heroState}>لا يوجد مسارات حالياً</div>
        )}

        {!isLoading &&
          !isError &&
          featuredPaths.map((path) => {
            const theme = getPathTheme(path.title);
            const Icon = theme.Icon;
            const stepsCount = Array.isArray(path.steps) ? path.steps.length : null;

            return (
              <button
                key={path.id}
                type="button"
                className={styles.heroTile}
                onClick={() => navigate(`/learning-path/${path.id}`)}
              >
                <div className={styles.heroHeader}>
                  <div className={styles.heroWatermark} aria-hidden="true">
                    <Icon />
                  </div>
                  <div className={styles.heroBadges}>
                    {stepsCount != null && (
                      <span className={`${styles.heroBadge} ${styles.heroBadgeSteps}`}>
                        {`${stepsCount} خطوات`}
                      </span>
                    )}
                    <span className={`${styles.heroBadge} ${styles.heroBadgeType}`}>
                      {theme.label}
                    </span>
                  </div>
                </div>

                <div className={styles.heroBody}>
                  <h2 className={styles.heroTitle}>{path.title}</h2>
                  <div className={styles.heroHint}>اضغط للدخول إلى الخطة</div>
                </div>

                <div className={styles.heroCta} aria-hidden="true">
                  اضغط للدخول إلى الخطة
                </div>
              </button>
            );
          })}
      </section>
    </div>
  );
};

export default Paths;
