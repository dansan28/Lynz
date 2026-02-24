import React, { useState } from 'react';
import { Heart, MessageCircle, Flame, Star } from 'lucide-react';
import '../styles/ReviewCard.css';

const ReviewCard = ({ review }) => {
  const [liked, setLiked] = useState(false);
  const [hotTake, setHotTake] = useState(false);

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="user-info">
          <div className="avatar-placeholder" />
          <span className="username">{review.user}</span>
        </div>
        <div className="rating">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              fill={i < review.rating ? "var(--accent-primary)" : "none"} 
              color={i < review.rating ? "var(--accent-primary)" : "var(--text-secondary)"}
            />
          ))}
        </div>
      </div>

      <div className="review-content">
        <div className="album-cover">
          <img src={review.image} alt={review.title} />
        </div>
        <div className="review-text-container">
          <h3 className="review-title">{review.title}</h3>
          <p className="review-artist">{review.artist}</p>
          <p className="review-text">{review.text}</p>
        </div>
      </div>

      <div className="review-actions">
        <button 
          className={`action-btn ${liked ? 'liked' : ''}`} 
          onClick={() => setLiked(!liked)}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
          <span>{review.likes + (liked ? 1 : 0)}</span>
        </button>

        <button className="action-btn">
          <MessageCircle size={18} />
          <span>{review.comments}</span>
        </button>

        <button 
          className={`action-btn ${hotTake ? 'hot' : ''}`} 
          onClick={() => setHotTake(!hotTake)}
          title="Hot Take"
        >
          <Flame size={18} fill={hotTake ? "currentColor" : "none"} />
          <span>{review.hotTakes + (hotTake ? 1 : 0)}</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
