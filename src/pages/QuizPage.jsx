import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from '../styles/Quiz.module.css'; // تأكدي من إنشاء ملف الـ CSS

const QuizPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const quizData = location.state?.quizData;

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    if (!quizData || !quizData.questions) {
        return <div className={styles.container}>لا توجد بيانات للاختبار.. يرجى العودة للخلف.</div>;
    }

    const questions = quizData.questions;
    const progressPercent = Math.round(((currentQuestion + 1) / questions.length) * 100);
    const optionLabels = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
    const quizTitle = quizData?.title || quizData?.name || 'اختبار';

    const handleOptionClick = (questionId, choiceIndex) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [questionId]: choiceIndex
        });
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResult();
        }
    };

    const calculateResult = () => {
        let correctCount = 0;
        questions.forEach((q) => {
            const correctAnswerIndex = q.choices.findIndex(c => c.is_correct === 1 || c.is_correct === true);
            if (selectedAnswers[q.id] === correctAnswerIndex) {
                correctCount++;
            }
        });
        const finalScore = Math.round((correctCount / questions.length) * 100);
        setScore(finalScore);
        setShowResult(true);
    };

    if (showResult) {
        return (
            <div className={styles.container}>
                <div className={styles.resultCard}>
                    <div className={styles.resultHeader}>
                        <div className={styles.resultTitle}>نتيجة الاختبار</div>
                        <div className={styles.resultSub}>{quizTitle}</div>
                    </div>
                    <div className={styles.scoreCircle} style={{ '--score': score }}>
                        <span>{score}%</span>
                    </div>
                    <p>{score >= 50 ? "أحسنت! لقد اجتزت الاختبار بنجاح." : "حاول مرة أخرى لتحسين مستواك."}</p>
                    <button type="button" onClick={() => navigate('/courses')} className={styles.button}>
                        العودة للكورسات
                    </button>
                </div>
            </div>
        );
    }

    const currentQ = questions[currentQuestion];

    return (
        <div className={styles.container}>
            <div className={styles.quizCard}>
                <div className={styles.header}>
                    <div className={styles.headerRow}>
                        <div className={styles.headerTitle}>{quizTitle}</div>
                        <button type="button" className={styles.exitButton} onClick={() => navigate(-1)}>
                            رجوع
                        </button>
                    </div>
                    <div className={styles.headerMeta}>
                        <span className={styles.badge}>السؤال {currentQuestion + 1} من {questions.length}</span>
                        <span className={styles.badge}>{progressPercent}%</span>
                    </div>
                    <div className={styles.progress}>
                        <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
                    </div>
                </div>
                
                <h3 className={styles.questionText}>{currentQ.text}</h3>

                <div className={styles.optionsList}>
                    {currentQ.choices.map((choice, index) => (
                        <button
                            key={choice.id}
                            type="button"
                            className={`${styles.optionButton} ${selectedAnswers[currentQ.id] === index ? styles.selected : ''}`}
                            onClick={() => handleOptionClick(currentQ.id, index)}
                            aria-pressed={selectedAnswers[currentQ.id] === index}
                        >
                            <span className={styles.optionMarker}>{optionLabels[index] || index + 1}</span>
                            <span className={styles.optionText}>{choice.text}</span>
                        </button>
                    ))}
                </div>

                <button 
                    type="button"
                    className={styles.nextButton}
                    disabled={selectedAnswers[currentQ.id] === undefined}
                    onClick={handleNext}
                >
                    {currentQuestion === questions.length - 1 ? "إنهاء الاختبار" : "السؤال التالي"}
                </button>
            </div>
        </div>
    );
};

export default QuizPage;
