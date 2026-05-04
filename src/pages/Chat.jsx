import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "../features/chat/chatSlice";
import styles from "../styles/Chat.module.css";
import img from "../img/Robot face-cuate.svg";

const Chat = () => {
  const dispatch = useDispatch();
  const { messages, loading } = useSelector((state) => state.chat);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    dispatch(sendMessage(input));
    setInput("");
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <img src={img} alt="Gemini bot" className={styles.avatar} />
          <div>
            <div className={styles.headerTitle}>Gemini AI</div>
            <div className={styles.headerSubtitle}>محادثة ذكية</div>
          </div>
        </div>
      </div>

      <div className={styles.messagesList}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>ابدأ بإرسال سؤال...</div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`${styles.messageItem} ${
                msg.role === "user" ? styles.user : styles.gemini
              }`}
            >
              <div className={styles.messageText}>{msg.text}</div>
            </div>
          ))
        )}

        {loading && <p>AI يكتب...</p>}
      </div>

      <div className={styles.inputContainer}>
        <input
          className={styles.inputField}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك هنا"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          disabled={loading}
        />
        <button
          className={styles.sendButton}
          onClick={handleSend}
          disabled={loading}
        >
          {loading ? "جارٍ الإرسال..." : "إرسال"}
        </button>
      </div>
    </div>
  );
};

export default Chat;