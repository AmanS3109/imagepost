import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__header">
        <div className="skeleton-card__avatar"></div>
        <div className="skeleton-card__lines">
          <div className="skeleton-card__line skeleton-card__line--short"></div>
          <div className="skeleton-card__line skeleton-card__line--shorter"></div>
        </div>
      </div>
      <div className="skeleton-card__image"></div>
      <div className="skeleton-card__actions">
        <div className="skeleton-card__action"></div>
        <div className="skeleton-card__action"></div>
        <div className="skeleton-card__action"></div>
      </div>
      <div className="skeleton-card__text">
        <div className="skeleton-card__text-line"></div>
        <div className="skeleton-card__text-line"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
