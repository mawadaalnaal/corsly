import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAdminCourse } from "../../features/admin/adminCoursesSlice";
import styles from '../../styles/Admin/AdminCourses.module.css';

const AdminCourseForm = ({ onAdded }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.adminCourses); // تأكد من استخدام نفس الslice الصحيح

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    youtube_url: "",
    duration: "",
    level: "",
    
  });

  const [errors, setErrors] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(null);

    try {
      await dispatch(
        addAdminCourse({
          ...formData,
          category_id: Number(formData.category_id),
          duration: formData.duration ? Number(formData.duration) : null,
        })
      ).unwrap();

      alert("✅ تم إضافة الكورس بنجاح");
      setFormData({
        title: "",
        description: "",
        category_id: "",
        youtube_url: "",
        duration: "",
        level: "",
        
      });

      if (onAdded) onAdded(); // إغلاق النافذة بعد الإضافة

    } catch (error) {
      setErrors(error.data?.errors || { general: "فشل الإضافة" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h2 className={styles.formTitle}>إضافة كورس جديد</h2>

      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="عنوان الكورس"
        required
        className={styles.inputField}
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="الوصف"
        required
        className={styles.textAreaField}
      />
      <input
        type="number"
        name="category_id"
        value={formData.category_id}
        onChange={handleChange}
        placeholder="ID التصنيف"
        required
        className={styles.inputField}
      />
      <input
        type="url"
        name="youtube_url"
        value={formData.youtube_url}
        onChange={handleChange}
        placeholder="رابط اليوتيوب"
        required
        className={styles.inputField}
      />
    
      <select
        name="level"
        value={formData.level}
        onChange={handleChange}
        className={styles.selectField}
      >
        <option value="">-- اختر المستوى --</option>
        <option value="beginner">مبتدئ</option>
        <option value="intermediate">متوسط</option>
        <option value="advanced">متقدم</option>
      </select>
     
      <button
        type="submit"
        disabled={loading}
        className={styles.submitButton}
      >
        {loading ? "جارٍ الإضافة..." : "إضافة"}
      </button>

      {errors && (
        <div className={styles.errorBox}>
         {Object.entries(errors).map(([key, val]) => (
  <div key={key}>
    <strong>{key}:</strong> {Array.isArray(val) ? val[0] : val}
  </div>
))}

        </div>
      )}
    </form>
  );
};

export default AdminCourseForm;