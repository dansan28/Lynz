import "../styles/profile.css";

function Profile() {
  return (
    <div className="profile-page">
      <section className="profile">
        <img
          src="https://i.pravatar.cc/150"
          alt="Avatar"
          className="avatar"
        />

        <h2>@cerotechs</h2>
        <p className="bio">
          Tainy no te conoce.
        </p>

        <div className="stats">
          <div>
            <strong>12</strong>
            <span> Reviews</span>
          </div>
          <div>
            <strong>240</strong>
            <span> Likes</span>
          </div>
          <div>
            <strong>Maio empresario</strong>
            <span> Fav</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
