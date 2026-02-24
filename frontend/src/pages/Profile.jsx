import { useAuth } from '../hooks/useAuth';
import "../styles/profile.css";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="profile-page">
        <section className="profile">
          <p>Debes iniciar sesión para ver tu perfil</p>
        </section>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <section className="profile">
        <img
          src="https://i.pravatar.cc/150"
          alt="Avatar"
          className="avatar"
        />

        <h2>@{user.username || user.email}</h2>
        <p className="bio">
          {user.bio || "Sin biografía"}
        </p>

        <div className="stats">
          <div>
            <strong>{user.reviewCount || 0}</strong>
            <span> Reviews</span>
          </div>
          <div>
            <strong>{user.likeCount || 0}</strong>
            <span> Likes</span>
          </div>
          <div>
            <strong>{user.favoriteArtist || 'N/A'}</strong>
            <span> Fav</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
