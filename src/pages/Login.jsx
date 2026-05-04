import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { fetchFavorites } from '../features/favorites/favoritesSlice';


import { Link, useNavigate } from 'react-router-dom';
import styles from '../styles/Auth.module.css';
import img from '../img/login.svg';
import img2 from '../img2/Login.svg';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, loading, token } = useSelector((state) => state.auth);
  const { isDarkMode } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (token) {
      dispatch(fetchFavorites());
    
      navigate('/profile');
    }
  }, [token, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authImage}>
        <img 
          src={isDarkMode ? img2 : img} 
          alt="تسجيل الدخول" 
        />
      </div>

      <div className={styles.authFormContainer}>
        <div className={styles.authFormWrapper}>
          <h2>تسجيل الدخول</h2>
          {error && <p style={{ color: 'red' }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={styles.authButton}
            >
              {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>

          <p>
            ليس لديك حساب؟ <Link to="/register">إنشاء حساب</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
