import React from 'react';
import styles from '../styles/Home.module.css';
import heroimg from '../img/الرئيسية.svg';
import heroimg2 from '../img2/الرئيسية.svg';
import { RiSendPlaneFill } from 'react-icons/ri';
import { useTheme } from '../context/ThemeContext';

import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  // افترض ان عندك token في الريدوكس (غير حسب تطبيقك)
  const token = useSelector(state => state.auth.token);

  const handleClick = () => {
    if (token) {
      // اذا مسجل دخول
      navigate('/courses');
    } else {
      // اذا مو مسجل دخول
      navigate('/login');
    }
  };
  return (
    <div className={styles.home}>
      <div className={styles.ambient} aria-hidden="true">
        <span className={`${styles.shape} ${styles.shapeA}`} />
        <span className={`${styles.shape} ${styles.shapeB}`} />
        <span className={`${styles.shape} ${styles.shapeC}`} />
        <span className={`${styles.shape} ${styles.shapeD}`} />
        <div className={`${styles.spinnerWrap} ${styles.spinnerWrapA}`}>
          <div className={styles.spinner}>
            <div className={styles.spinnerInner} />
          </div>
        </div>
        <div className={`${styles.spinnerWrap} ${styles.spinnerWrapB}`}>
          <div className={styles.spinner}>
            <div className={styles.spinnerInner} />
          </div>
        </div>
      </div>
      <div className={styles.content}>
        <h1 className={styles.title}>منصة كورسلي</h1>
        <br /> 
   

        <p className={styles.description}>
          مرحباً بكم في موقع كورسلي وجهتكم الشاملة لاكتساب المهارات التقنية عبر دورات متخصصة تغطي جميع المجالات التقنية بجودة عالية
        </p>
        <button className={styles.coursesButton} onClick={handleClick}>
      الكورسات
      <RiSendPlaneFill className={styles.buttonIcon} />
    </button>
      </div>
      <div className={styles.imageSection}>
        <img 
          src={isDarkMode ? heroimg2 : heroimg} 
          alt="Online Learning" 
          className={styles.homeImage}
        />
      </div>
    </div>
  );
};

export default Home;
