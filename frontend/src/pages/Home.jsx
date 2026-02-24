import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ReviewCard from '../components/ReviewCard';
import { TrendingUp, Flame, Users, Newspaper } from 'lucide-react';
import { reviewsService } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [trendingItems, setTrendingItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        setLoading(true);
        const response = await reviewsService.getHotReviews();
        const reviewsData = response.reviews || response.data || [];
        
        if (reviewsData.length === 0) {
          throw new Error('Sin datos');
        }
        
        setReviews(reviewsData);
        
        setTrendingItems(reviewsData.slice(0, 4).map(review => ({
          id: review.id,
          title: review.title,
          artist: review.artist,
          type: 'Album',
          image: review.image || 'https://via.placeholder.com/200'
        })));
      } catch (err) {
        console.error('Error cargando reseñas:', err);
        
        const fallbackReviews = [
          {
            id: 1,
            user: "music_lover_99",
            title: "Midnights",
            artist: "Taylor Swift",
            rating: 5,
            text: "An absolute masterpiece. The production is top notch and the lyrics are hauntingly beautiful.",
            image: "https://upload.wikimedia.org/wikipedia/en/9/9f/Midnights_-_Taylor_Swift.png",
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
            image: "https://cdn-images.dzcdn.net/images/cover/a3c3b409f0d5bd781821ec0fd79d5b15/1900x1900-000000-80-0-0.jpg",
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
            image: "https://m.media-amazon.com/images/I/81Z1KTX8egL._UF1000,1000_QL80_.jpg",
            likes: 300,
            comments: 120,
            hotTakes: 450
          },
          {
            id: 4,
            user: "jazz_enthusiast",
            title: "Hymn for the Weekend",
            artist: "Coldplay",
            rating: 4,
            text: "Such a vibrant collaboration. The fusion of different genres works perfectly here.",
            image: "https://via.placeholder.com/300x300?text=Coldplay+Album",
            likes: 2100,
            comments: 89,
            hotTakes: 34
          },
          {
            id: 5,
            user: "pop_fanatic",
            title: "Renaissance",
            artist: "Beyoncé",
            rating: 5,
            text: "Beyoncé never disappoints. This is a journey from start to finish.",
            image: "https://via.placeholder.com/300x300?text=Beyonce+Album",
            likes: 5630,
            comments: 203,
            hotTakes: 156
          },
          {
            id: 6,
            user: "alternative_soul",
            title: "Guts",
            artist: "Olivia Rodrigo",
            rating: 4,
            text: "Raw and emotional. Some songs are absolute bangers, others are more introspective.",
            image: "https://via.placeholder.com/300x300?text=Olivia+Album",
            likes: 3400,
            comments: 112,
            hotTakes: 78
          }
        ];
        
        setReviews(fallbackReviews);
        setTrendingItems(fallbackReviews.slice(0, 4).map(review => ({
          id: review.id,
          title: review.title,
          artist: review.artist,
          type: 'Album',
          image: review.image
        })));
        
        setError('Backend no disponible - Mostrando datos de demo');
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  const news = [
    { id: 1, title: "Kendrick Lamar announces new tour", date: "2h ago" },
    { id: 2, title: "Grammy nominations revealed", date: "5h ago" },
    { id: 3, title: "New collaboration between...", date: "1d ago" },
  ];

  return (
    <Layout>
      <div className="container home-container">
        {error && <div style={{ color: 'red', padding: '20px', textAlign: 'center' }}>{error}</div>}
        {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Cargando contenido...</div>}

        {!loading && (
          <>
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
                  {reviews.length > 0 ? (
                    reviews.map(review => (
                      <ReviewCard key={review.id} review={review} />
                    ))
                  ) : (
                    <p style={{ textAlign: 'center', padding: '20px' }}>No hay reseñas disponibles</p>
                  )}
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
          </>
        )}

      </div>
    </Layout>
  );
};

export default Home;
