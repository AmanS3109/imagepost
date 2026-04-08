import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Explore = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('http://localhost:3000/api/posts')
      .then((res) => {
        setPosts(res.data.posts);
      })
      .catch((err) => {
        console.error('Error fetching posts:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="explore-page" id="explore-page">
        <div className="explore-page__skeleton-grid">
          {Array.from({ length: 9 }).map((_, i) => (
            <div className="explore-page__skeleton-item" key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="explore-page" id="explore-page">
        <div className="explore-page__empty">
          <div className="explore-page__empty-icon">
            <svg viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
            </svg>
          </div>
          <h2>Explore</h2>
          <p>Photos from all posts will appear here. Share something to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="explore-page" id="explore-page">
      <div className="explore-page__grid">
        {posts.map((post) => (
          <div className="explore-page__item" key={post._id}>
            <img src={post.image} alt={post.caption || 'Post'} loading="lazy" />
            <div className="explore-page__item-overlay">
              <div className="explore-page__item-stat">
                <svg viewBox="0 0 24 24">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                </svg>
                {Math.floor(Math.random() * 200) + 10}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
