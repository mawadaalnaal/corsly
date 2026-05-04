import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminUsers, deleteAdminUser } from "../../features/admin/adminUsersSlice";
import styles from '../../styles/Admin/AdminCourses.module.css';
import { useNavigate } from "react-router-dom";
import {ArrowRight } from "lucide-react";

const AdminUsers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading } = useSelector((state) => state.adminUsers);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(fetchAdminUsers(token));
    }
  }, [dispatch]);

  const handleDelete = (id) => {
    const token = localStorage.getItem("token");
    if (window.confirm("هل أنت متأكد من حذف المستخدم؟")) {
      dispatch(deleteAdminUser({ id, token }));
    }
  };

  return (
    <div className={styles.adminContainer}>
      <button className={styles.backBtn} onClick={() => navigate("/admin/dashboard")}>
      <ArrowRight size={16} style={{ marginLeft: 6 }} />
        الرجوع للوحة التحكم
      </button>

      {loading && <p className={styles.loadingText}>جاري التحميل...</p>}

      <table className={styles.courseTable}>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>البريد الإلكتروني</th>
            <th>العمليات</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button
                  onClick={() => handleDelete(u.id)}
                  className={styles.deleteBtn}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
