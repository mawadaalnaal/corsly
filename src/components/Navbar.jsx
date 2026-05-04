import React, { useState } from 'react';
import {
  FaHome, FaThLarge, FaKey, FaUser, FaComments,
  FaHeart, FaLightbulb, FaCog, FaSignOutAlt, FaBars, FaTimes, FaMoon, FaSun, FaEyeSlash, FaPalette, FaRoute
} from 'react-icons/fa';
import styles from '../styles/Navbar.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import logoImg from '../img/اللوغو1.png';
import logoImg2 from '../img2/اللوغو.png';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((state) => state.auth);
  const { isDarkMode, toggleTheme, isVisionColor, toggleVision } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoSection}>
        <img
          src={isDarkMode ? logoImg2 : logoImg}
          alt="منصة كورسلي"
          className={styles.logoImage}
        />
      </div>

      

      <div className={`${styles.iconsSection} ${isMenuOpen ? styles.showMenu : ''}`}>
       <ul>
  <li onClick={toggleMenu}>
    <Link to="/" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="الرئيسية" aria-label="الرئيسية">
      <FaHome />
      <span>الرئيسية</span>
    </Link>
  </li>
  <li onClick={toggleMenu}>
    <Link to="/courses" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="الكورسات" aria-label="الكورسات">
      <FaThLarge />
      <span>الكورسات</span>
    </Link>
  </li>
  <li onClick={toggleMenu}>
    <Link to="/paths" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="المسارات" aria-label="المسارات">
      <FaRoute />
      <span>المسارات</span>
    </Link>
  </li>
  <li onClick={toggleMenu}>
    <Link to="/chat" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="شاتAI" aria-label="شاتAI">
      <FaComments />
      <span>شات AI</span>
    </Link>
  </li>
  <li onClick={toggleMenu}>
    <Link to="/favorites" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="المفضلة" aria-label="المفضلة">
      <FaHeart />
      <span>المفضلة</span>
    </Link>
  </li>
  <li onClick={toggleMenu}>
    <Link to="/suggestions" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="الاقتراحات" aria-label="الاقتراحات">
      <FaLightbulb />
      <span>الاقتراحات</span>
    </Link>
  </li>
  {user?.email === "admin@example.com" && (
    <li onClick={toggleMenu}>
      <Link to="/admin/dashboard" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="لوحة التحكم" aria-label="لوحة التحكم">
        <FaCog />
        <span>لوحة التحكم</span>
      </Link>
    </li>
  )}
  {token ? (
    <li onClick={toggleMenu}>
      <Link to="/profile" className={`${styles.icon} ${styles.tooltip}`} data-tooltip="حسابي" aria-label="حسابي">
        <FaUser />
        <span>حسابي</span>
      </Link>
    </li>
  ) : (
    <li onClick={toggleMenu}>
      <Link to="/login" className={styles.icon} aria-label="تسجيل الدخول">
        <FaKey />
        <span>تسجيل الدخول</span>
      </Link>
    </li>
  )}
  {token && (
    <li onClick={handleLogout}>
      <button
        type="button"
        className={`${styles.icon} ${styles.tooltip}`}
        aria-label="تسجيل الخروج"
        data-tooltip="تسجيل الخروج"
      >
        <FaSignOutAlt />
        <span>تسجيل الخروج</span>
      </button>
    </li>
  )}
</ul>

        
      </div>
      <div className={styles.navRight}>
        <div className={styles.logoutAndTheme}>
          <button
            type="button"
            className={`${styles.actionButton} ${styles.tooltip}`}
            onClick={toggleTheme}
            aria-label={isDarkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            aria-pressed={isDarkMode}
            data-tooltip={isDarkMode ? 'نهاري' : 'ليلي'}
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            className={`${styles.actionButton} ${styles.tooltip}`}
            onClick={toggleVision}
            aria-label={
              isVisionColor ? 'إيقاف وضع ضعف الرؤية اللونية' : 'تفعيل وضع ضعف الرؤية اللونية'
            }
            aria-pressed={isVisionColor}
            data-tooltip={isVisionColor ? 'ضعف الرؤية اللونية' : 'وضع عادي'}
          >
            {isVisionColor ? <FaPalette /> : <FaEyeSlash />}
          </button>
        </div>

        <div className={styles.hamburger} onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
