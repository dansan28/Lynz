import React from 'react';
import Layout from '../components/Layout';
import ReviewCard from '../components/ReviewCard';
import { TrendingUp, Flame, Users, Newspaper } from 'lucide-react';
import '../styles/Home.css';

// Mejor que sean variables en lugar de copiar el puto link de la foto 40 veces
var Midnights_Taylor_Swift_ALBUM_URL = "https://upload.wikimedia.org/wikipedia/en/9/9f/Midnights_-_Taylor_Swift.png";
var SOS_SZA_ALBUM_URL = "https://cdn-images.dzcdn.net/images/cover/a3c3b409f0d5bd781821ec0fd79d5b15/1900x1900-000000-80-0-0.jpg";
var The_Weeknd_Artist_Image_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc2hZuN6ioXANHBzTsCJLzj2oE1F29gda8Aw&s";
var Flowers_Miley_Cyrus_SONG_URL = "https://m.media-amazon.com/images/M/MV5BYzU3ZTFkZDctYmNlNi00ZjMxLTgwNGItYTI1YjdmOWJiNTQzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg";
var Radical_Optimism_Dua_Lipa_ALBUM_URL = "https://m.media-amazon.com/images/I/81Z1KTX8egL._UF1000,1000_QL80_.jpg";

const Home = () => {
  const trendingItems = [
    { id: 1, title: "Midnights", artist: "Taylor Swift", type: "Album", image: Midnights_Taylor_Swift_ALBUM_URL },
    { id: 2, title: "SOS", artist: "SZA", type: "Album", image: SOS_SZA_ALBUM_URL },
    { id: 3, title: "The Weeknd", artist: "Artist", type: "Artist", image: The_Weeknd_Artist_Image_URL },
    { id: 4, title: "Flowers", artist: "Miley Cyrus", type: "Song", image: Flowers_Miley_Cyrus_SONG_URL },
  ];

  const reviews = [
    {
      id: 1,
      user: "music_lover_99",
      title: "Midnights",
      artist: "Taylor Swift",
      rating: 5,
      text: "An absolute masterpiece. The production is top notch and the lyrics are hauntingly beautiful.",
      image: Midnights_Taylor_Swift_ALBUM_URL,
      likes: 1240,
      comments: 45,
      hotTakes: 12
    },
    {
      id: 2,
      user: "indie_kid",
      title: "SOS",
      artist: "SZA",
      rating: 4,
      text: "Great album but feels a bit too long. Some tracks could have been cut.",
      image: SOS_SZA_ALBUM_URL,
      likes: 850,
      comments: 32,
      hotTakes: 5
    },
    {
      id: 3,
      user: "rock_critic",
      title: "Radical Optimism",
      artist: "Dua Lipa",
      rating: 2,
      text: "Honestly, I expected more. It feels repetitive and lacks the punch of Future Nostalgia. #HotTake",
      image: Radical_Optimism_Dua_Lipa_ALBUM_URL,
      likes: 300,
      comments: 120,
      hotTakes: 450
    }
  ];

  const news = [
    { id: 1, title: "Kendrick Lamar announces new tour", date: "2h ago" },
    { id: 2, title: "Grammy nominations revealed", date: "5h ago" },
    { id: 3, title: "New collaboration between...", date: "1d ago" },
  ];

  return (
    <Layout>
      <div className="container home-container">
        
        {/* Trending Section */}
        <section className="section trending-section">
          <div className="section-header">
            <TrendingUp className="text-accent" />
            <h2>Trending Now</h2>
          </div>
          <div className="trending-grid">
            {trendingItems.map(item => (
              <div key={item.id} className="trending-card">
                <div className="trending-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="trending-info">
                  <h4>{item.title}</h4>
                  <p>{item.artist}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="main-content-grid">
          {/* Reviews Feed */}
          <div className="feed-column">
            <div className="feed-tabs">
              <button className="tab active">Popular</button>
              <button className="tab"><Flame size={16} /> Hot Takes</button>
              <button className="tab"><Users size={16} /> Friends</button>
            </div>
            
            <div className="reviews-list">
              {reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>

          {/* Sidebar (News, etc) */}
          <aside className="sidebar">
            <div className="sidebar-section">
              <div className="section-header">
                <Newspaper size={20} className="text-accent" />
                <h3>Music News</h3>
              </div>
              <ul className="news-list">
                {news.map(item => (
                  <li key={item.id} className="news-item">
                    <p className="news-title">{item.title}</p>
                    <span className="news-date">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

      </div>
    </Layout>
  );
};

export default Home;
