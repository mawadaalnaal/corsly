import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import styles from '../styles/Playlist.module.css';

const Playlist = () => {
  const { id } = useParams();
  const location = useLocation();

  // ✅ Redux token (مهم جداً)
  const token = useSelector((state) => state.auth.token);

  const lastSentRef = useRef(0);

  const playlistId = location.state?.playlistId;
  const title = location.state?.title;

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // -----------------------------
  // 🎥 فتح الفيديو + إرسال progress
  // -----------------------------
  const openVideo = (videoId) => {
    setSelectedVideo(videoId);
    sendProgress(videoId);
  };

  const closeVideo = () => setSelectedVideo(null);

  // -----------------------------
  // 📊 إرسال progress للباك
  // -----------------------------
  const sendProgress = async (videoId) => {
    if (!token) return;

    const now = Date.now();

    // حماية من spam requests
    if (now - lastSentRef.current < 5000) return;
    lastSentRef.current = now;

    try {
      await axios.post(
        'http://127.0.0.1:8000/api/course/progress',
        {
          course_id: id,
          video_id: videoId,
          progress: 20 // لاحقاً نخليها حسب الفيديو الحقيقي
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json'
          }
        }
      );
    } catch (err) {
      console.log('Progress Error:', err.response?.data || err.message);
    }
  };

  // -----------------------------
  // 📥 تحميل playlist
  // -----------------------------
  useEffect(() => {
    if (!playlistId) {
      console.log('❌ Missing playlistId');
      return;
    }

    const fetchPlaylist = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          'http://127.0.0.1:8000/api/youtube/playlist-items',
          {
            params: { playlistId }
          }
        );

        setVideos(res.data.items || []);
      } catch (err) {
        console.log('Playlist Error:', err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylist();
  }, [playlistId]);

  return (
    <div className={styles.page}>

      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>جميع دروس الكورس</p>
        </div>

        <Link to={`/courses/${id}`} className={styles.backBtn}>
          ← رجوع
        </Link>
      </div>

      {/* GRID */}
      {loading ? (
        <div className={styles.loading}>جاري تحميل الكورس...</div>
      ) : (
        <div className={styles.grid}>
          {videos.map((video, index) => {
            const vid = video?.snippet?.resourceId?.videoId;

            return (
              <div key={vid} className={styles.card}>

                <div className={styles.thumb}>
                  <img
                    src={video?.snippet?.thumbnails?.medium?.url}
                    alt={video?.snippet?.title}
                  />
                </div>

                <div className={styles.info}>
                  <span className={styles.index}>درس {index + 1}</span>

                  <h3 className={styles.videoTitle}>
                    {video?.snippet?.title}
                  </h3>

                  <button
                    className={styles.watchBtn}
                    onClick={() => openVideo(vid)}
                  >
                    ▶ مشاهدة
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* MODAL */}
      {selectedVideo && (
        <div className={styles.modalOverlay} onClick={closeVideo}>

          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

            <button className={styles.closeBtn} onClick={closeVideo}>
              ✕
            </button>

            <iframe
              className={styles.iframe}
              src={`https://www.youtube-nocookie.com/embed/${selectedVideo}?autoplay=1`}
              title="video"
              allowFullScreen
            />

          </div>

        </div>
      )}

    </div>
  );
};

export default Playlist;