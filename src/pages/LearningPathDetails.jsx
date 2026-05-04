import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetLearningPathByIdQuery } from '../features/paths/pathsAPI'; // ✅ الصح
import styles from '../styles/LearningPathDetails.module.css';
import CourseCard from '../components/CourseCard';
import { useSelector } from 'react-redux';

const LearningPathDetails = () => {
  const { id } = useParams();
  const favorites = useSelector((state) => state.favorites.items || []);
  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ بدل ما تجيب كل المسارات وتفلتر، جيب مسار واحد مباشرة
  const { data: path, isLoading, isError } = useGetLearningPathByIdQuery(id);

  const steps = useMemo(() => {
    const raw = Array.isArray(path?.steps) ? path.steps : [];
    return [...raw].sort((a, b) => (a?.order ?? 0) - (b?.order ?? 0));
  }, [path?.steps]);

  useEffect(() => {
    setActiveIndex(0);
  }, [id]);

  useEffect(() => {
    if (activeIndex > steps.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, steps.length]);

  const activeStep = steps[activeIndex];
  const activeCourses = Array.isArray(activeStep?.courses) ? activeStep.courses : [];
  const progressPercent = useMemo(() => {
    if (steps.length <= 1) return 0;
    return Math.round((activeIndex / (steps.length - 1)) * 100);
  }, [activeIndex, steps.length]);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>صار خطأ بجلب البيانات</p>;
  if (!path) return <div>Not Found</div>;

  return (
    <div className={styles.container}>

      {/* ================= PATH HEADER ================= */}
      <div className={styles.pathHeader}>
        <h1 className={styles.title}>{path.title}</h1>

        {path.description && (
          <p className={styles.pathDescription}>
            {path.description}
          </p>
        )}
      </div>

      {/* ================= STEPPER (HORIZONTAL) ================= */}
      <div className={styles.stepperShell} aria-label="خطوات المسار">
        {steps.length === 0 ? (
          <div className={styles.emptyState}>لا يوجد خطوات لهذا المسار</div>
        ) : (
          <ol
            className={`${styles.stepper} ${steps.length > 6 ? styles.stepperScroll : styles.stepperSpread}`}
            style={{ '--progress': `${progressPercent}%` }}
            aria-label="الخط الزمني للمسار"
          >
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isDone = index < activeIndex;
              return (
                <li
                  key={step.id ?? `${index}-${step.title}`}
                  className={`${styles.stepNode} ${isActive ? styles.stepNodeActive : ''} ${isDone ? styles.stepNodeDone : ''}`}
                >
                  <button
                    type="button"
                    className={styles.stepBtn}
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`الانتقال إلى الخطوة ${index + 1}`}
                  >
                    <span className={styles.stepCircle}>
                      <span className={styles.stepNumber}>{index + 1}</span>
                    </span>
                  </button>
                  <div className={styles.stepLabel} title={step.title}>
                    {step.title ?? `خطوة ${index + 1}`}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* ================= ACTIVE STEP ================= */}
      {steps.length > 0 && activeStep && (
        <div className={styles.activeStepCard}>
          <div className={styles.activeStepLayout}>
            <div className={styles.activeStepInfo}>
              <div className={styles.activeStepHeader}>
                <div className={styles.activeStepMeta}>
                  <span className={styles.activeStepBadge}>
                    {activeStep.order != null ? `الخطوة ${activeStep.order}` : `الخطوة ${activeIndex + 1}`}
                  </span>
                  <span className={styles.activeStepBadgeMuted}>
                    {`${activeCourses.length} كورس`}
                  </span>
                </div>
                <h2 className={styles.activeStepTitle}>{activeStep.title}</h2>
                {activeStep.description && (
                  <p className={styles.activeStepDesc}>{activeStep.description}</p>
                )}
              </div>
            </div>

            <div className={styles.activeStepCourses}>
              {activeCourses.length > 0 ? (
                <div className={styles.activeCourses}>
                  {activeCourses.map((course) => (
                    <CourseCard
                      key={course.id ?? course.title}
                      course={course}
                      isFavorite={favorites.some((fav) => fav?.course?.id === course?.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className={styles.emptyCourses}>لا يوجد كورسات داخل هذه الخطوة</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPathDetails;
