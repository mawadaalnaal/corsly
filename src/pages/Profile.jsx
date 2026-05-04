import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Auth.module.css';
import img from '../img/profile.svg';
import img2 from '../img2/profile.svg';
import { useTheme } from '../context/ThemeContext';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const { user, token, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      dispatch(getUser());
    }
  }, [token, dispatch, navigate]);

  if (loading)
    return (
      <div className={`${styles.authContainer} ${styles.profileLayout}`}>
        <div className={`${styles.authFormContainer} ${styles.profileFormContainer}`}>
          <div className={styles.authFormWrapper}>
            <p>تحميل البيانات...</p>
          </div>
        </div>
      </div>
    );

  if (!user)
    return (
          <div className={`${styles.authContainer} ${styles.profileLayout}`}>
      <div className={`${styles.authImage} ${styles.profileImage}`}>
        <img 
          src={isDarkMode ? img2 : img} 
          alt="صورة الملف الشخصي" 
        />
      </div>
        <div className={`${styles.authFormContainer} ${styles.profileFormContainer}`}>
          <div className={styles.authFormWrapper}>
            <p>لا يوجد مستخدم مسجل</p>
          </div>
        </div>
      </div>
    );

  return (
    <div className={`${styles.authContainer} ${styles.profileLayout}`}>
      <div className={`${styles.authImage} ${styles.profileImage}`}>
        <img 
          src={isDarkMode ? img2 : img} 
          alt="صورة الملف الشخصي" 
        />
      </div>
      <div className={`${styles.authFormContainer} ${styles.profileFormContainer}`}>
        <div className={styles.authFormWrapper}>
          <h2>بيانات المستخدم</h2>
          <div className={styles.profileData}>
            <p>الاسم: {user.first_name} {user.last_name}</p>
            <p>البريد الإلكتروني: {user.email}</p>
            {user.university && <p>الجامعة: {user.university}</p>}
            {user.major && <p>التخصص: {user.major}</p>}
            {user.academic_year && <p>السنة الأكاديمية: {user.academic_year}</p>}
            {user.academic_level && <p>المستوى الأكاديمي: {user.academic_level}</p>}
            {user.about && <p>نبذة عني: {user.about}</p>}
          </div>

          <div className={styles.buttonGroup} style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              type="button"
              className={styles.authButton}
              onClick={() => navigate('/suggestions')}
            >
              الاقتراحات
            </button>
            <button
              type="button"
              className={styles.authButton}
              onClick={() => navigate('/profile/stats')}
            >
              الإحصائيات
            </button>
            <button
              type="button"
              className={styles.authButton}
              onClick={() => navigate('/favorites')}
            >
              المفضلة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
