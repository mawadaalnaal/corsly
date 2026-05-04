// import React, { useMemo } from 'react';
// import { useParams } from 'react-router-dom';
// import { useGetPlaylistByIdQuery } from '../features/courses/coursesAPI';
// import styles from '../styles/Courses.module.css';

// const getYoutubeId = (url) => {
//   const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
//   const match = url?.match(regExp);
//   return (match && match[2].length === 11) ? match[2] : null;
// };

// const PlaylistDetails = () => {
//   const { id } = useParams();
//   const { data: playlistData, isLoading, error } = useGetPlaylistByIdQuery(id, { skip: !id });

//   const videos = useMemo(() => {
//     if (!playlistData) return [];
//     const payload = playlistData.data || playlistData;
//     // possible shapes: { videos: [...] } or array
//     if (Array.isArray(payload)) return payload;
//     if (payload.videos) return payload.videos;
//     if (payload.items) return payload.items;
//     return [];
//   }, [playlistData]);

//   const videoIds = useMemo(() => videos.map(v => getYoutubeId(v.youtube_url || v.url || v.link) || v.video_id || null).filter(Boolean), [videos]);

//   if (!id) return <div className={styles.container}><p>لم يتم تمرير معرف قائمة التشغيل.</p></div>;

//   return (
//     <div className={styles.container} style={{ padding: 20 }}>
//       <h1>قائمة التشغيل - تفاصيل (ID: {id})</h1>

//       {isLoading && <p>جارٍ جلب بيانات القائمة...</p>}
//       {error && <p>حصل خطأ أثناء جلب القائمة.</p>}

//       {!isLoading && !videos.length && <p>لا توجد فيديوهات في هذه القائمة.</p>}

//       {videos.length > 0 && (
//         <>
//           <section style={{ marginBottom: 18 }}>
//             <h3>قائمة الـ YouTube IDs (عدد: {videoIds.length})</h3>
//             <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
//               {videoIds.map((vid, idx) => (
//                 <code key={idx} style={{ padding: '6px 8px', background: '#f3f3f3', borderRadius: 6 }}>{vid}</code>
//               ))}
//             </div>
//           </section>

//           <section style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
//             <div>
//               {videos.map((v, idx) => (
//                 <div key={v.id || idx} style={{ marginBottom: 14, display: 'flex', gap: 12 }}>
//                   <img src={v.poster_url || `https://img.youtube.com/vi/${getYoutubeId(v.youtube_url || v.url || v.link)}/hqdefault.jpg`} alt={v.title} style={{ width: 160, height: 90, objectFit: 'cover' }} />
//                   <div>
//                     <div style={{ fontWeight: 700 }}>{v.title || v.name || `فيديو ${idx + 1}`}</div>
//                     <div style={{ marginTop: 6 }}>
//                       <button className="buttonPrimary" onClick={() => window.open(v.youtube_url || v.url || v.link, '_blank')}>فتح على يوتيوب</button>
//                       <button className="buttonSecondary" style={{ marginLeft: 8 }} onClick={() => alert('مضمّن: سيتم تشغيل الفيديو داخل المنصة إن توافر مشغّل مضمّن')}>مشاهدة على المنصة</button>
//                     </div>
//                     <div style={{ marginTop: 6, color: '#666' }}>ID: {getYoutubeId(v.youtube_url || v.url || v.link) || v.video_id || 'N/A'}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <aside>
//               <h4>معلومات سريعة</h4>
//               <p>عدد الفيديوهات: {videos.length}</p>
//               <p>IDs المهيأة: {videoIds.length}</p>
//               <div style={{ marginTop: 12 }}>
//                 <button onClick={() => { navigator.clipboard?.writeText(videoIds.join(',')).then(()=>alert('تم نسخ الـ IDs')) }} className="buttonPrimary">نسخ كل الـ IDs</button>
//               </div>
//             </aside>
//           </section>
//         </>
//       )}
//     </div>
//   );
// };

// export default PlaylistDetails;
