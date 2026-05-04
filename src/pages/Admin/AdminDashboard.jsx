import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../../features/auth/authSlice";
import { getAdminCourses } from "../../features/admin/adminCoursesSlice";
import { fetchAdminUsers } from "../../features/admin/adminUsersSlice";
import { fetchRecommendations } from "../../features/admin/adminRecommendationsSlice";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import styles from "../../styles/Admin/AdminDashboard.module.css";
import { ArrowLeft, BookOpen, MessagesSquare, User, Users } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';


const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { courses, loading: loadingCourses } = useSelector((state) => state.adminCourses);
  const { users, loading: loadingUsers } = useSelector((state) => state.adminUsers);
  const { recommendations, loading: loadingRecommendations } = useSelector((state) => state.adminRecommendations);
  const [activeTab, setActiveTab] = useState("courses");

 useEffect(() => {
  if (token) {
    dispatch(getUser());
    dispatch(getAdminCourses());
    dispatch(fetchAdminUsers(token));
    dispatch(fetchRecommendations({ token }));
  }
}, [dispatch, token]);

  const metrics = useMemo(() => {
    const safeCourses = Array.isArray(courses) ? courses : [];
    const safeUsers = Array.isArray(users) ? users : [];
    const safeRecommendations = Array.isArray(recommendations) ? recommendations : [];
    return {
      coursesCount: safeCourses.length,
      usersCount: safeUsers.length,
      recommendationsCount: safeRecommendations.length,
      latestCourses: safeCourses.slice(0, 3),
      latestUsers: safeUsers.slice(0, 5),
      latestRecommendations: safeRecommendations.slice(0, 5),
    };
  }, [courses, recommendations, users]);

  const monthLabels = useMemo(
    () => ["ينا", "فبر", "مار", "أبر", "ماي", "يون", "يول", "أغس", "سبت", "أكت", "نوف", "ديس"],
    [],
  );

  const distribute = (total, buckets) => {
    const safeTotal = Math.max(0, Number(total) || 0);
    const safeBuckets = Math.max(1, Number(buckets) || 1);
    const base = Math.floor(safeTotal / safeBuckets);
    let remainder = safeTotal - base * safeBuckets;
    return Array.from({ length: safeBuckets }, (_, i) => {
      const wave = Math.round(Math.abs(Math.sin((i + 1) * 1.3)) * 2);
      const extra = remainder > 0 ? 1 : 0;
      remainder -= extra;
      return Math.max(0, base + wave + extra);
    });
  };

  const coursesChart = useMemo(() => {
    const series = distribute(metrics.coursesCount, monthLabels.length);
    return monthLabels.map((name, index) => ({ name, value: series[index] ?? 0 }));
  }, [metrics.coursesCount, monthLabels]);

  const usersChart = useMemo(() => {
    const series = distribute(metrics.usersCount, monthLabels.length);
    return monthLabels.map((name, index) => ({ name, value: series[index] ?? 0 }));
  }, [metrics.usersCount, monthLabels]);

  const SectionHeader = ({ title, onClick, itemCount, compact = false }) => (
    <div className={`${styles.sectionHeader} ${compact ? styles.sectionHeaderCompact : ''}`}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {itemCount > 3 && (
        <button type="button" className={styles.viewAllBtn} onClick={onClick}>
          عرض الكل <ArrowLeft size={16} />
        </button>
      )}
    </div>
  );

  return (
    <div className={styles.dashboardWrapper}>
      <AdminSidebar />
      <main className={styles.mainContent}>
        <header className={styles.topTabs}>
          <button
            type="button"
            className={`${styles.topTab} ${activeTab === "courses" ? styles.topTabActive : ""}`}
            onClick={() => {
              setActiveTab("courses");
              navigate("/admin/courses");
            }}
          >
            <BookOpen size={18} />
            الكورسات
          </button>
          <button
            type="button"
            className={`${styles.topTab} ${activeTab === "users" ? styles.topTabActive : ""}`}
            onClick={() => {
              setActiveTab("users");
              navigate("/admin/users");
            }}
          >
            <Users size={18} />
            المستخدمين
          </button>
          <button
            type="button"
            className={`${styles.topTab} ${activeTab === "recommendations" ? styles.topTabActive : ""}`}
            onClick={() => {
              setActiveTab("recommendations");
              navigate("/admin/recommendations");
            }}
          >
            <MessagesSquare size={18} />
            التوصيات
          </button>
        </header>

        {(loadingCourses || loadingUsers || loadingRecommendations) && (
          <div className={styles.loadingStrip}>جاري التحميل...</div>
        )}

        <section className={styles.kpiRow}>
          <div className={styles.kpiCard}>
            <div className={styles.kpiLeft}>
              <div className={styles.kpiValue}>{metrics.coursesCount}</div>
              <div className={styles.kpiLabel}>الكورسات</div>
            </div>
            <div className={styles.kpiRight}>
              <div className={styles.kpiChip}>هذا الشهر</div>
              <div className={styles.kpiIcon}><BookOpen size={18} /></div>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiLeft}>
              <div className={styles.kpiValue}>{metrics.usersCount}</div>
              <div className={styles.kpiLabel}>المستخدمين</div>
            </div>
            <div className={styles.kpiRight}>
              <div className={styles.kpiChip}>هذا الشهر</div>
              <div className={styles.kpiIcon}><User size={18} /></div>
            </div>
          </div>

          <div className={styles.kpiCard}>
            <div className={styles.kpiLeft}>
              <div className={styles.kpiValue}>{metrics.recommendationsCount}</div>
              <div className={styles.kpiLabel}>التوصيات</div>
            </div>
            <div className={styles.kpiRight}>
              <div className={styles.kpiChip}>هذا الشهر</div>
              <div className={styles.kpiIcon}><MessagesSquare size={18} /></div>
            </div>
          </div>

          <div className={styles.kpiBigCard}>
            <div className={styles.kpiBigTitle}>الكورسات</div>
            <div className={styles.kpiBigSub}>لوحة تحكم الإدارة</div>
          </div>
        </section>

        <section className={styles.chartsRow}>
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div className={styles.chartTitle}>الكورسات</div>
              <div className={styles.kpiChip}>هذا الشهر</div>
            </div>
            <div className={styles.chartBody}>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={coursesChart} margin={{ top: 4, right: 0, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="var(--primary-color)" radius={[10, 10, 6, 6]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div className={styles.chartTitle}>المستخدمين</div>
              <div className={styles.kpiChip}>هذا الشهر</div>
            </div>
            <div className={styles.chartBody}>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={usersChart} margin={{ top: 6, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className={styles.bottomGrid}>
          <div className={styles.bottomMain}>
            <SectionHeader
              title="أحدث الكورسات"
              onClick={() => navigate("/admin/courses")}
              itemCount={metrics.coursesCount}
              compact
            />
            <div className={styles.latestCourses}>
              {metrics.latestCourses.map((course) => (
                <div key={course.id} className={styles.courseCard}>
                  <div className={styles.courseMedia}>
                    {course.poster_url ? (
                      <img src={course.poster_url} alt={course.title} className={styles.courseImage} />
                    ) : (
                      <div className={styles.courseMediaFallback} aria-hidden="true" />
                    )}
                  </div>
                  <div className={styles.courseBody}>
                    <div className={styles.courseTitle}>{course.title}</div>
                    <div className={styles.courseDesc}>{course.description}</div>
                    <div className={styles.courseMeta}>
                      <span className={styles.courseMetaPill}>المشاهدات: {course.views ?? 0}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.bottomSide}>
            <div className={styles.sideCard}>
              <SectionHeader
                title="أحدث التوصيات"
                onClick={() => navigate("/admin/recommendations")}
                itemCount={metrics.recommendationsCount}
                compact
              />
              <div className={styles.sideList}>
                {metrics.latestRecommendations.map((rec) => (
                  <div key={rec.id} className={styles.sideListItem}>
                    <div className={styles.sideListText}>
                      <div className={styles.sideListTitle}>
                        {rec.user?.name ? `${rec.user.name}` : "مستخدم مجهول"}
                      </div>
                      <div className={styles.sideListSub}>
                        {rec.message ? rec.message.slice(0, 60) : "—"}
                      </div>
                    </div>
                    <div className={styles.sideListArrow} aria-hidden="true">›</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.sideCard}>
              <SectionHeader
                title="أحدث المستخدمين"
                onClick={() => navigate("/admin/users")}
                itemCount={metrics.usersCount}
                compact
              />
              <div className={styles.usersList}>
                {metrics.latestUsers.map((u) => (
                  <div key={u.id} className={styles.userRow}>
                    <div className={styles.userAvatar}>{(u.name || u.email || "U")[0]}</div>
                    <div className={styles.userInfo}>
                      <div className={styles.userName}>{u.name || "—"}</div>
                      <div className={styles.userEmail}>{u.email || "—"}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
