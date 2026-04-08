import React, { useState, useRef } from 'react';

const PostCard = ({ post, index = 0 }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(() => Math.floor(Math.random() * 200) + 10);
  const [saved, setSaved] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const lastTapRef = useRef(0);

  // Use real username from populated user, fallback for old posts
  const username = post.user?.username || 'unknown';
  const avatarLetter = username.charAt(0).toUpperCase();

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      if (!liked) {
        setLiked(true);
        setLikeCount(prev => prev + 1);
      }
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 900);
    }
    lastTapRef.current = now;
  };

  const handleLikeToggle = () => {
    setLiked(prev => !prev);
    setLikeCount(prev => (liked ? prev - 1 : prev + 1));
  };

  const handleSaveToggle = () => {
    setSaved(prev => !prev);
  };

  // Calculate real time ago from post.createdAt
  const timeAgo = () => {
    if (!post.createdAt) return '';
    const diff = Date.now() - new Date(post.createdAt).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;
    const weeks = Math.floor(days / 7);
    return `${weeks}w`;
  };

  return (
    <article className="post-card" style={{ animationDelay: `${index * 0.08}s` }} id={`post-${post._id}`}>
      {/* Header */}
      <div className="post-card__header">
        <div className="post-card__avatar post-card__avatar--letter">
          <span>{avatarLetter}</span>
        </div>
        <div className="post-card__user-info">
          <div className="post-card__username">{username}</div>
        </div>
        <button className="post-card__more" aria-label="More options">
          <svg viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M4.5 12a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Image */}
      <div className="post-card__image-container" onClick={handleDoubleTap}>
        <img src={post.image} alt={post.caption || 'Post image'} loading="lazy" />
        <div className={`post-card__heart-overlay ${showHeartOverlay ? 'post-card__heart-overlay--active' : ''}`}>
          <svg viewBox="0 0 24 24">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
          </svg>
        </div>
      </div>

      {/* Actions */}
      <div className="post-card__actions">
        <button
          className={`post-card__action-btn ${liked ? 'post-card__action-btn--liked' : ''}`}
          onClick={handleLikeToggle}
          aria-label={liked ? 'Unlike' : 'Like'}
          id={`like-btn-${post._id}`}
        >
          {liked ? (
            <svg viewBox="0 0 24 24">
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          )}
        </button>

        {/* Comment */}
        <button className="post-card__action-btn" aria-label="Comment">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
          </svg>
        </button>

        {/* Share */}
        <button className="post-card__action-btn" aria-label="Share">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
          </svg>
        </button>

        {/* Save/Bookmark */}
        <button
          className={`post-card__action-btn post-card__action-btn--save`}
          onClick={handleSaveToggle}
          aria-label={saved ? 'Unsave' : 'Save'}
          id={`save-btn-${post._id}`}
        >
          {saved ? (
            <svg viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
            </svg>
          )}
        </button>
      </div>

      {/* Like count */}
      <div className="post-card__likes">{likeCount.toLocaleString()} likes</div>

      {/* Caption */}
      {post.caption && (
        <div className="post-card__caption">
          <strong>{username}</strong>
          {post.caption}
        </div>
      )}

      {/* Time */}
      <div className="post-card__time">{timeAgo()}</div>
    </article>
  );
};

export default PostCard;
