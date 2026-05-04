import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChartLine, FaClock, FaGraduationCap, FaHeart, FaLayerGroup, FaPlay, FaRobot } from 'react-icons/fa';
import styles from '../styles/Dashboard.module.css';

const formatDuration = (seconds) => {
  const s = Math.max(0, Number(seconds) || 0);
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  if (hours <= 0) return `${minutes} دقيقة`;
  return `${hours} ساعة و ${minutes} دقيقة`;
};

const calcRing = (percent) => {
  const r = 44;
  const c = 2 * Math.PI * r;
  const value = Math.max(0, Math.min(100, Number(percent) || 0));
  const offset = c - (value / 100) * c;
  return { r, c, offset, value };
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://127.0.0.1:8000/api/user/stats", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(() => setError('تعذر تحميل الإحصائيات حالياً'));
  }, []);

  const token = localStorage.getItem("token");
  const courses = stats?.courses_details ?? [];
  const watchedCount = courses.length;
  const completedCount = Number(stats?.completed_courses_count) || 0;
  const understanding = typeof stats?.average_understanding === 'number' ? stats.average_understanding : Number(stats?.average_understanding) || 0;
  const avgProgress = watchedCount
    ? Math.round(courses.reduce((sum, c) => sum + (Number(c.progress) || 0), 0) / watchedCount)
    : 0;
  const topCourses = [...courses].sort((a, b) => (Number(b.progress) || 0) - (Number(a.progress) || 0)).slice(0, 6);
  const usageSecondsRaw = localStorage.getItem('usageSeconds');
  const usageSeconds = Number.isFinite(Number(usageSecondsRaw)) ? Number(usageSecondsRaw) : 0;
  const usageText = formatDuration(usageSeconds);
  const ring = calcRing(avgProgress);

  if (!token) return <div className={styles.page}><div className={styles.shell}><div className={styles.emptyState}>الرجاء تسجيل الدخول أولاً.</div></div></div>;
  if (error) return <div className={styles.page}><div className={styles.shell}><div className={styles.emptyState}>{error}</div></div></div>;
  if (!stats) return <div className={styles.page}><div className={styles.shell}><div className={styles.loading}>جار التحميل...</div></div></div>;

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.top}>
          <div className={styles.hero}>
            <div className={styles.heroLeft}>
              <div className={styles.kicker}>Dashboard</div>
              <h1 className={styles.title}>لوحة المتابعة</h1>
              <div className={styles.subtitle}>إحصائياتك التعليمية وتقدمك داخل الكورسات</div>
            </div>
            <div className={styles.heroRight}>
              <button type="button" className={styles.quickButton} onClick={() => navigate('/courses')}>
                <FaGraduationCap /> الكورسات
              </button>
              <button type="button" className={styles.quickButton} onClick={() => navigate('/favorites')}>
                <FaHeart /> المفضلة
              </button>
              <button type="button" className={styles.quickButton} onClick={() => navigate('/chat')}>
                <FaRobot /> الشات
              </button>
              <button type="button" className={styles.primaryQuickButton} onClick={() => navigate('/profile/stats')}>
                <FaChartLine /> تقارير
              </button>
            </div>
          </div>

          <div className={styles.cardsGrid}>
            <div className={styles.metricCard}>
              <div className={styles.metricTop}>
                <div className={styles.metricIcon}><FaPlay /></div>
                <div>
                  <div className={styles.metricLabel}>كورسات تابعتها</div>
                  <div className={styles.metricValue}>{watchedCount}</div>
                </div>
              </div>
              <div className={styles.metricFoot}>
                <span className={styles.badge}><FaLayerGroup /> قائمة التقدم</span>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricTop}>
                <div className={styles.metricIcon}><FaGraduationCap /></div>
                <div>
                  <div className={styles.metricLabel}>كورسات مكتملة</div>
                  <div className={styles.metricValue}>{completedCount}</div>
                </div>
              </div>
              <div className={styles.metricFoot}>
                <span className={styles.badge}>جاهز للشهادة</span>
              </div>
            </div>

            <div className={styles.metricCard}>
              <div className={styles.metricTop}>
                <div className={styles.metricIcon}><FaChartLine /></div>
                <div>
                  <div className={styles.metricLabel}>متوسط الفهم</div>
                  <div className={styles.metricValue}>{understanding}%</div>
                </div>
              </div>
              <div className={styles.metricFoot}>
                <span className={styles.badge}>تحليل الكويز</span>
              </div>
            </div>

            <div className={styles.metricCardWide}>
              <div className={styles.wideLeft}>
                <div className={styles.metricLabel}>متوسط التقدم</div>
                <div className={styles.metricValue}>{avgProgress}%</div>
                <div className={styles.wideSub}>من جميع الكورسات المتاحة في التتبع</div>
                <div className={styles.wideMeta}>
                  <span className={styles.badge}><FaClock /> {usageText}</span>
                </div>
              </div>
              <div className={styles.wideRight}>
                <svg className={styles.ring} viewBox="0 0 120 120" aria-label="متوسط التقدم">
                  <circle className={styles.ringBg} cx="60" cy="60" r={ring.r} />
                  <circle
                    className={styles.ringFg}
                    cx="60"
                    cy="60"
                    r={ring.r}
                    strokeDasharray={ring.c}
                    strokeDashoffset={ring.offset}
                  />
                  <text x="60" y="66" textAnchor="middle" className={styles.ringText}>
                    {ring.value}%
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionTitle}>أعلى الكورسات تقدماً</div>
            </div>

            {topCourses.length <= 0 ? (
              <div className={styles.emptyState}>لا توجد بيانات تفصيلية حتى الآن.</div>
            ) : (
              <div className={styles.table}>
                {topCourses.map((course) => (
                  <div className={styles.tableRow} key={course.id}>
                    <div className={styles.rowTitle}>{course.title}</div>
                    <div className={styles.rowRight}>
                      <div className={styles.rowPercent}>{course.progress}%</div>
                      <div className={styles.rowBar}>
                        <div className={styles.rowFill} style={{ width: `${course.progress}%` }} />
                      </div>
                      <div className={styles.rowMeta}>آخر نشاط: {course.last_activity}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className={styles.side}>
            <div className={styles.sideCard}>
              <div className={styles.sideTitle}>نصيحة اليوم</div>
              <div className={styles.sideText}>
                ثبّت روتين يومي: 25 دقيقة مشاهدة + 5 دقائق مراجعة، وراقب متوسط الفهم لتحسين النتائج.
              </div>
            </div>

            <div className={styles.sideCard}>
              <div className={styles.sideTitle}>اختصارات</div>
              <div className={styles.shortcuts}>
                <button type="button" className={styles.shortcut} onClick={() => navigate('/courses')}>
                  <FaGraduationCap /> تصفّح الكورسات
                </button>
                <button type="button" className={styles.shortcut} onClick={() => navigate('/favorites')}>
                  <FaHeart /> افتح المفضلة
                </button>
                <button type="button" className={styles.shortcut} onClick={() => navigate('/chat')}>
                  <FaRobot /> اسأل الذكاء
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
