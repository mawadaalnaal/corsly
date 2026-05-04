import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitRecommendation } from '../features/recommendations/recommendationsSlice';
import styles from '../styles/RecommendationForm.module.css';
import img from '../img/اكتب مقترحاتك هنا.svg';
import img2 from '../img2/اكتب مقترحاتك هنا.svg';
import { useTheme } from '../context/ThemeContext';

const RecommendationForm = () => {
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();
   const { token } = useSelector((state) => state.auth);
  const { status, error } = useSelector((state) => state.recommendations);
  const { isDarkMode } = useTheme();

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    dispatch(submitRecommendation({ data: { message }, token }));
    setMessage('');
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.imageSection}>
        <img src={isDarkMode ? img2 : img} alt="Recommendation Visual" className={styles.image} />
      </div>

      <form onSubmit={handleSubmit} className={styles.formSection}>
        <h2 className={styles.title}>أرسل توصيتك</h2>
        <textarea
          className={styles.textarea}
          placeholder="أدخل توصيتك هنا..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={styles.button}
        >
          {status === 'loading' ? 'جارٍ الإرسال...' : 'إرسال التوصية'}
        </button>
        {status === 'failed' && <p className={styles.errorMessage}>{error}</p>}
        {status === 'succeeded' && (
<p className={styles.successMessage}> لقد تم استلام رسالتك بنجاح، شكرًا لتواصلك معنا!</p>
        )}
      </form>
    </div>
  );
};

export default RecommendationForm;
