import React, { useState, useMemo } from "react";
import Layout from "../components/Layout";
import "../styles/Moderators.css";

const Moderators = () => {
  const [artists, setArtists] = useState([
    {
      id: 1,
      name: "Taylor Swift",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_2.png",
    },
    {
      id: 2,
      name: "SZA",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/SZA_at_the_2023_MTV_Video_Music_Awards.png",
    },
    {
      id: 3,
      name: "Artista Sin Imagen",
      image: "",
    },
  ]);

  const [albums, setAlbums] = useState([
    {
      id: 1,
      title: "Midnights",
      artist: "Taylor Swift",
      image: "https://upload.wikimedia.org/wikipedia/en/9/9f/Midnights_-_Taylor_Swift.png",
    },
    {
      id: 2,
      title: "SOS",
      artist: "SZA",
      image: "https://cdn-images.dzcdn.net/images/cover/a3c3b409f0d5bd781821ec0fd79d5b15/1900x1900-000000-80-0-0.jpg",
    },
  ]);

  const [songs, setSongs] = useState([
    {
      id: 1,
      title: "Anti-Hero",
      artist: "Taylor Swift",
      album: "Midnights",
      image: "https://upload.wikimedia.org/wikipedia/en/9/9f/Midnights_-_Taylor_Swift.png",
    },
  ]);

  const [currentView, setCurrentView] = useState('artists');
  const [displayMode, setDisplayMode] = useState('table'); // Always table view
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'title', 'artist'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc', 'desc'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    artist: "",
    album: "",
    image: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      title: "",
      artist: "",
      album: "",
      image: "",
    });
    setIsEditing(false);
    setEditingId(null);
    setIsModalOpen(false);
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (currentView === 'artists') {
      const newArtist = { ...formData, id: artists.length + 1 };
      setArtists([...artists, newArtist]);
    } else if (currentView === 'albums') {
      const newAlbum = { ...formData, id: albums.length + 1 };
      setAlbums([...albums, newAlbum]);
    } else if (currentView === 'songs') {
      const newSong = { ...formData, id: songs.length + 1 };
      setSongs([...songs, newSong]);
    }
    resetForm();
  };

  const handleEdit = (item) => {
    setFormData(item);
    setIsEditing(true);
    setEditingId(item.id);
    setIsModalOpen(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (currentView === 'artists') {
      setArtists(artists.map(artist => artist.id === editingId ? { ...formData, id: editingId } : artist));
    } else if (currentView === 'albums') {
      setAlbums(albums.map(album => album.id === editingId ? { ...formData, id: editingId } : album));
    } else if (currentView === 'songs') {
      setSongs(songs.map(song => song.id === editingId ? { ...formData, id: editingId } : song));
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (currentView === 'artists') {
      setArtists(artists.filter(artist => artist.id !== id));
    } else if (currentView === 'albums') {
      setAlbums(albums.filter(album => album.id !== id));
    } else if (currentView === 'songs') {
      setSongs(songs.filter(song => song.id !== id));
    }
  };

  const filteredAndSortedItems = useMemo(() => {
    let items = [];
    if (currentView === 'artists') {
      items = artists;
    } else if (currentView === 'albums') {
      items = albums;
    } else if (currentView === 'songs') {
      items = songs;
    }

    // Filter by search term
    if (searchTerm) {
      items = items.filter(item => {
        const searchValue = searchTerm.toLowerCase();
        return (
          (item.name || item.title || '').toLowerCase().includes(searchValue) ||
          (item.artist || '').toLowerCase().includes(searchValue) ||
          (item.album || '').toLowerCase().includes(searchValue)
        );
      });
    }

    // Sort items
    items.sort((a, b) => {
      let aValue = '';
      let bValue = '';

      if (sortBy === 'name' || sortBy === 'title') {
        aValue = (a.name || a.title || '').toLowerCase();
        bValue = (b.name || b.title || '').toLowerCase();
      } else if (sortBy === 'artist') {
        aValue = (a.artist || '').toLowerCase();
        bValue = (b.artist || '').toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });

    return items;
  }, [artists, albums, songs, currentView, searchTerm, sortBy, sortOrder]);

  const renderForm = () => {
    if (currentView === 'artists') {
      return (
        <>
          <input
            type="text"
            name="name"
            placeholder="Nombre del Artista"
            value={formData.name}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="url"
            name="image"
            placeholder="URL de la Imagen"
            value={formData.image}
            onChange={handleInputChange}
            className="moderators-input"
          />
        </>
      );
    } else if (currentView === 'albums') {
      return (
        <>
          <input
            type="text"
            name="title"
            placeholder="Título del Álbum"
            value={formData.title}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="text"
            name="artist"
            placeholder="Artista"
            value={formData.artist}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="url"
            name="image"
            placeholder="URL de la Imagen"
            value={formData.image}
            onChange={handleInputChange}
            className="moderators-input"
          />
        </>
      );
    } else if (currentView === 'songs') {
      return (
        <>
          <input
            type="text"
            name="title"
            placeholder="Título de la Canción"
            value={formData.title}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="text"
            name="artist"
            placeholder="Artista"
            value={formData.artist}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="text"
            name="album"
            placeholder="Álbum"
            value={formData.album}
            onChange={handleInputChange}
            className="moderators-input"
            required
          />
          <input
            type="url"
            name="image"
            placeholder="URL de la Imagen"
            value={formData.image}
            onChange={handleInputChange}
            className="moderators-input"
          />
        </>
      );
    }
  };

  const renderGridView = () => {
    return (
      <div className="moderators-items">
        {filteredAndSortedItems.map((item) => (
          <div key={item.id} className="moderators-item">
            <img src={item.image || 'https://placehold.co/150x150/242424/ffffff?text=No+Image'} alt={item.title || item.name} className="moderators-image" onError={(e) => e.target.src = 'https://placehold.co/150x150/242424/ffffff?text=No+Image'} />
            <h3>{item.title || item.name}</h3>
            {item.artist && <p>Artista: {item.artist}</p>}
            {item.album && <p>Álbum: {item.album}</p>}
            <div className="item-buttons">
              <button onClick={() => handleEdit(item)} className="moderators-edit">Editar</button>
              <button onClick={() => handleDelete(item.id)} className="moderators-delete">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderListView = () => {
    return (
      <div className="moderators-list">
        {filteredAndSortedItems.map((item) => (
          <div key={item.id} className="moderators-list-item">
            <img src={item.image || 'https://placehold.co/60x60/242424/ffffff?text=No+Image'} alt={item.title || item.name} className="moderators-list-image" onError={(e) => e.target.src = 'https://placehold.co/60x60/242424/ffffff?text=No+Image'} />
            <div className="moderators-list-content">
              <h4>{item.title || item.name}</h4>
              {item.artist && <span className="moderators-list-meta">Artista: {item.artist}</span>}
              {item.album && <span className="moderators-list-meta">Álbum: {item.album}</span>}
            </div>
            <div className="item-buttons">
              <button onClick={() => handleEdit(item)} className="moderators-edit">Editar</button>
              <button onClick={() => handleDelete(item.id)} className="moderators-delete">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderTableView = () => {
    const handleSort = (column) => {
      if (sortBy === column) {
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
      } else {
        setSortBy(column);
        setSortOrder('asc');
      }
    };

    return (
      <div className="moderators-table-container">
        <table className="moderators-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th onClick={() => handleSort('name')} className="sortable">
                {currentView === 'artists' ? 'Nombre' : 'Título'}
                {sortBy === 'name' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
              </th>
              {currentView !== 'artists' && (
                <th onClick={() => handleSort('artist')} className="sortable">
                  Artista
                  {sortBy === 'artist' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                </th>
              )}
              {currentView === 'songs' && <th>Álbum</th>}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={item.image || 'https://placehold.co/50x50/242424/ffffff?text=No+Image'}
                    alt={item.title || item.name}
                    className="moderators-table-image"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/50x50/242424/ffffff?text=No+Image';
                      e.target.onerror = null; // Prevent infinite loop
                    }}
                  />
                </td>
                <td>{item.title || item.name}</td>
                {currentView !== 'artists' && <td>{item.artist}</td>}
                {currentView === 'songs' && <td>{item.album}</td>}
                <td>
                  <div className="item-buttons">
                    <button onClick={() => handleEdit(item)} className="moderators-edit">Editar</button>
                    <button onClick={() => handleDelete(item.id)} className="moderators-delete">Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderItems = () => {
    return renderTableView();
  };

  return (
    <Layout>
      <div className="moderators-container">
        <h1 className="moderators-title">Panel de Moderadores</h1>

        {/* Navigation Tabs */}
        <div className="view-tabs">
          <button onClick={() => { setCurrentView('artists'); resetForm(); setSearchTerm(''); }} className={currentView === 'artists' ? 'active' : ''}>Artistas</button>
          <button onClick={() => { setCurrentView('albums'); resetForm(); setSearchTerm(''); }} className={currentView === 'albums' ? 'active' : ''}>Álbumes</button>
          <button onClick={() => { setCurrentView('songs'); resetForm(); setSearchTerm(''); }} className={currentView === 'songs' ? 'active' : ''}>Canciones</button>
        </div>

        {/* Controls */}
        <div className="moderators-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder={`Buscar ${currentView === 'artists' ? 'artistas' : currentView === 'albums' ? 'álbumes' : 'canciones'}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Add Item Button */}
        <button onClick={openAddModal} className="add-item-button">
          Agregar {currentView === 'artists' ? 'Artista' : currentView === 'albums' ? 'Álbum' : 'Canción'}
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="moderator-modal" onClick={(e) => e.stopPropagation()}>
              <h2>{isEditing ? 'Editar' : 'Agregar'} {currentView === 'artists' ? 'Artista' : currentView === 'albums' ? 'Álbum' : 'Canción'}</h2>
              <form onSubmit={isEditing ? handleUpdate : handleAdd} className="moderators-form">
                {renderForm()}
                <button type="submit" className="moderators-button">{isEditing ? 'Actualizar' : 'Agregar'} {currentView === 'artists' ? 'Artista' : currentView === 'albums' ? 'Álbum' : 'Canción'}</button>
                <button type="button" onClick={resetForm} className="moderators-cancel">Cancelar</button>
              </form>
            </div>
          </div>
        )}

        {/* Items Display */}
        <div className="items-section">
          <h2>{currentView === 'artists' ? 'Artistas' : currentView === 'albums' ? 'Álbumes' : 'Canciones'} ({filteredAndSortedItems.length})</h2>
          {renderItems()}
        </div>
      </div>
    </Layout>
  );
};

export default Moderators;