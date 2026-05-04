import React, { useEffect, useState } from 'react';
import { FaMinus, FaPlus, FaSearch, FaStopCircle, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import styles from '../styles/FontSizeFab.module.css';

const FontSizeFab = () => {
  const { fontScale, fontMin, fontMax, increaseFont, decreaseFont } = useTheme();
  const [open, setOpen] = useState(false);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorText, setErrorText] = useState('');

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopAll = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const getReadableText = () => {
    const sel = window.getSelection?.();
    const selected = sel?.toString?.()?.trim?.() || '';
    if (selected) return selected;

    const title = document.title || '';
    const h1 = document.querySelector('h1')?.textContent?.trim?.() || '';
    const h2 = document.querySelector('h2')?.textContent?.trim?.() || '';
    const p = document.querySelector('p')?.textContent?.trim?.() || '';
    const parts = [title, h1, h2, p].filter(Boolean);
    const text = parts.join('. ');
    return text || 'لا يوجد نص واضح لقراءته. حاول تحديد النص أولاً.';
  };

  const speak = (text) => {
    if (!speechSupported) return;
    if (!text) return;

    try {
      setErrorText('');
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 1;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices?.() || [];
      const arVoice = voices.find((v) => (v.lang || '').toLowerCase().startsWith('ar'));
      if (arVoice) utterance.voice = arVoice;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => {
        setIsSpeaking(false);
        setErrorText('حدث خطأ أثناء قراءة النص');
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setErrorText('ميزة القراءة غير متاحة على هذا المتصفح');
    }
  };

  const handleRead = () => {
    speak(getReadableText());
  };

  useEffect(() => {
    if (!speechSupported) return;
    const onVoices = () => undefined;
    window.speechSynthesis.onvoiceschanged = onVoices;
    return () => {
      if (window.speechSynthesis.onvoiceschanged === onVoices) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, [speechSupported]);

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  return (
    <div className={styles.wrap} data-open={open ? 'true' : 'false'}>
      {!open ? (
        <button
          type="button"
          className={styles.mainButton}
          onClick={() => setOpen(true)}
          aria-label="أدوات الوصول"
          title="أدوات الوصول"
        >
          <FaSearch />
          <span className={styles.mainText}>++</span>
        </button>
      ) : (
        <div className={styles.panel} role="group" aria-label="أدوات الوصول">
          <button
            type="button"
            className={styles.mainButton}
            onClick={() => {
              stopAll();
              setOpen(false);
            }}
            aria-label="إغلاق"
            title="إغلاق"
          >
            <FaSearch />
          </button>
          <button
            type="button"
            className={styles.controlButton}
            onClick={increaseFont}
            aria-label="تكبير الخط"
            title="تكبير الخط"
            disabled={fontScale >= fontMax - 0.001}
          >
            <FaPlus />
          </button>
          <button
            type="button"
            className={styles.controlButton}
            onClick={decreaseFont}
            aria-label="تصغير الخط"
            title="تصغير الخط"
            disabled={fontScale <= fontMin + 0.001}
          >
            <FaMinus />
          </button>

          <button
            type="button"
            className={`${styles.controlButton} ${isSpeaking ? styles.controlButtonActive : ''}`}
            onClick={isSpeaking ? stopAll : handleRead}
            aria-label={isSpeaking ? 'إيقاف القراءة' : 'قراءة النص'}
            title={isSpeaking ? 'إيقاف القراءة' : 'قراءة النص'}
            disabled={!speechSupported}
          >
            {isSpeaking ? <FaVolumeMute /> : <FaVolumeUp />}
          </button>

          <button
            type="button"
            className={styles.dangerButton}
            onClick={stopAll}
            aria-label="إيقاف الكل"
            title="إيقاف الكل"
            disabled={!speechSupported}
          >
            <FaStopCircle />
          </button>
        </div>
      )}
      {open && errorText ? <div className={styles.error}>{errorText}</div> : null}
    </div>
  );
};

export default FontSizeFab;
