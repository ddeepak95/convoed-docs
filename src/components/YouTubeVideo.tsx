import {useState} from 'react';
import {videos} from './videos';
import styles from './YouTubeVideo.module.css';

export default function YouTubeVideo({video}: {video: keyof typeof videos}) {
  const {id, title} = videos[video];
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failedThumbnail, setFailedThumbnail] = useState<string | null>(null);
  return (
    <div className={styles.frame}>
      {activeId === id ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : /^[\w-]{11}$/.test(id) ? (
        <button
          className={styles.preview}
          type="button"
          aria-label={`Play ${title}`}
          onClick={() => setActiveId(id)}>
          {failedThumbnail === id ? (
            <strong>{title}</strong>
          ) : (
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailedThumbnail(id)}
            />
          )}
          <span className={styles.play} aria-hidden="true">▶</span>
        </button>
      ) : (
        <div className={styles.placeholder}>
          <img src="/img/icon.svg" alt="" />
          <strong>{title}</strong>
          <span>Video coming soon</span>
        </div>
      )}
    </div>
  );
}
