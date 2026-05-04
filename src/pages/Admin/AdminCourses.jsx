import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminCourses,
  removeAdminCourse,
} from "../../features/admin/adminCoursesSlice";
import AdminCourseForm from "./AdminCourseForm";
import styles from '../../styles/Admin/AdminCourses.module.css';
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AdminCourses = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { courses, loading } = useSelector((state) => state.adminCourses);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(getAdminCourses(token));
    }
  }, [dispatch, token]);

  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف الكورس؟")) {
      dispatch(removeAdminCourse(id));
    }
  };

  const handleAdded = () => {
    setShowModal(false);
  };

  return (
    <div className={styles.adminContainer}>
      {/* زر الرجوع للداشبورد */}
     
 <div className={styles.headerContainer}>
      <button
        className={styles.backBtn}
        onClick={() => navigate("/admin/dashboard")}
      >
        <ArrowRight size={16} style={{ marginLeft: 6 }} />
        الرجوع للوحة التحكم
      </button>

      <button
        className={styles.addCourseBtn}
        onClick={() => setShowModal(true)}
      >
        إضافة كورس
      </button>
    </div>
      {loading && <p className={styles.loadingText}>جاري التحميل...</p>}

      <table className={styles.courseTable}>
        <thead>
          <tr>
            <th>العنوان</th>
            <th>العمليات</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.title}</td>
              <td>
                <button
                  onClick={() => handleDelete(course.id)}
                  className={styles.deleteBtn}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <AdminCourseForm onAdded={handleAdded} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCourses;
