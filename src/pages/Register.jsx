import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import styles from '../styles/Auth.module.css';
import img from '../img/login.svg';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, loading, error } = useSelector((state) => state.auth);

  // الحقول حسب JSON
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [university, setUniversity] = useState('');
  const [major, setMajor] = useState('');
  const [academicYear, setAcademicYear] = useState('');

  useEffect(() => {
    if (token) navigate('/profile');
  }, [token, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== passwordConfirmation) {
      alert('كلمة المرور وتأكيدها غير متطابقين');
      return;
    }

    dispatch(
      register({
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        password_confirmation: passwordConfirmation,
        university,
        major,
        academic_year: academicYear,
      })
    );
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authImage}>
        <img src={img} alt="صورة التسجيل" />
      </div>
      <div className={styles.authFormContainer}>
        <div className={styles.authFormWrapper}>
          <h2>إنشاء حساب جديد</h2>
          {error && <p style={{ color: 'red' }}>{error}</p>}
 <form onSubmit={handleSubmit}>
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
    }}
  >
    <div className={styles.inputGroup}>
      <input
        type="text"
        placeholder="الاسم الأول"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        required
      />
    </div>
    <div className={styles.inputGroup}>
      <input
        type="text"
        placeholder="اسم العائلة"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        required
      />
    </div>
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
    <div className={styles.inputGroup}>
      <input
        type="password"
        placeholder="تأكيد كلمة المرور"
        value={passwordConfirmation}
        onChange={(e) => setPasswordConfirmation(e.target.value)}
        required
      />
    </div>
    <div className={styles.inputGroup}>
      <input
        type="text"
        placeholder="الجامعة"
        value={university}
        onChange={(e) => setUniversity(e.target.value)}
      />
    </div>
    <div className={styles.inputGroup}>
      <input
        type="text"
        placeholder="التخصص"
        value={major}
        onChange={(e) => setMajor(e.target.value)}
      />
    </div>
    <div className={styles.inputGroup}>
      <input
        type="text"
        placeholder="السنة الأكاديمية"
        value={academicYear}
        onChange={(e) => setAcademicYear(e.target.value)}
      />
    </div>
  </div>
  <button type="submit" disabled={loading} className={styles.authButton}>
    {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
  </button>
</form>

          <p>
            هل لديك حساب؟ <Link to="/login">تسجيل الدخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
