import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchRecommendations,
  deleteRecommendation,
} from "../../features/admin/adminRecommendationsSlice";
import styles from "../../styles/Admin/AdminCourses.module.css";
import { useNavigate } from "react-router-dom";
import {ArrowRight } from "lucide-react";

const AdminRecommendations = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { recommendations, loading, error } = useSelector(
    (state) => state.adminRecommendations
  );
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) {
      dispatch(fetchRecommendations({ token }));
    }
  }, [dispatch, token]);

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف التوصية؟")) {
      dispatch(deleteRecommendation({ id, token }));
    }
  };

  if (loading) return <p className={styles.loadingText}>جاري التحميل...</p>;
  if (error) return <p className={styles.errorBox}>حدث خطأ: {error}</p>;

  return (
    <div className={styles.adminContainer}>
      <button className={styles.backBtn} onClick={() => navigate("/admin/dashboard")}>
         <ArrowRight size={16} style={{ marginLeft: 6 }} />
        الرجوع للوحة التحكم
      </button>

      {recommendations.length === 0 && !loading ? (
        <p>لا توجد توصيات حالياً.</p>
      ) : (
        <table className={styles.courseTable}>
          <thead>
            <tr>
              <th>الرسالة</th>
              <th>اسم المرسل</th>
              <th>البريد الإلكتروني</th>
              <th>العمليات</th>
            </tr>
          </thead>
          <tbody>
            {recommendations.map((rec) => (
              <tr key={rec.id}>
                <td>{rec.message}</td>
                <td>{rec.user?.name || "-"}</td>
                <td>{rec.user?.email || "-"}</td>
                <td>
                  <button
                    onClick={() => handleDelete(rec.id)}
                    className={styles.deleteBtn}
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminRecommendations;
