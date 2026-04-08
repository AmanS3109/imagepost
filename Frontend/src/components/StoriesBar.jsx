import React from 'react';

const STORIES = [
  { id: 1, name: 'your_story', avatar: 'https://i.pravatar.cc/150?img=11', isYou: true },
  { id: 2, name: 'travel_diary', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 3, name: 'foodie.hub', avatar: 'https://i.pravatar.cc/150?img=13' },
  { id: 4, name: 'art_gallery', avatar: 'https://i.pravatar.cc/150?img=14' },
  { id: 5, name: 'nature_love', avatar: 'https://i.pravatar.cc/150?img=15' },
  { id: 6, name: 'pet_world', avatar: 'https://i.pravatar.cc/150?img=16' },
  { id: 7, name: 'fitness.pro', avatar: 'https://i.pravatar.cc/150?img=17' },
  { id: 8, name: 'music_vibes', avatar: 'https://i.pravatar.cc/150?img=18' },
  { id: 9, name: 'tech_daily', avatar: 'https://i.pravatar.cc/150?img=19' },
  { id: 10, name: 'book.worm', avatar: 'https://i.pravatar.cc/150?img=20' },
];

const StoriesBar = () => {
  return (
    <div className="stories-bar" id="stories-bar">
      {STORIES.map((story) => (
        <div className="story-item" key={story.id}>
          <div className="story-ring">
            <div className="story-ring__inner">
              <img src={story.avatar} alt={story.name} loading="lazy" />
            </div>
          </div>
          <span className="story-item__name">
            {story.isYou ? 'Your story' : story.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StoriesBar;
