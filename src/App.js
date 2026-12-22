import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const API_URL = (process.env.REACT_APP_API_URL || 'https://githubsuri.onrender.com').replace(/\/$/, '');

const optimizedImage = (url, width = 900) => {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`);
};

const projects = [
  {
    title: 'FoodKart',
    type: 'Java Full Stack Project',
    status: 'Building now',
    description:
      'A food-ordering application with a Spring Boot REST API, React frontend and MySQL database, built to practise layered architecture, JPA/Hibernate and end-to-end CRUD flows.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'React.js', 'MySQL'],
    links: [],
  },
  {
    title: 'Pixel Studio',
    type: 'React Frontend',
    status: 'Live',
    description:
      'A responsive design-agency website built with React and Vite, focused on clean sections, reusable components and a polished mobile layout.',
    tech: ['React.js', 'Vite', 'JavaScript', 'CSS'],
    links: [
      { label: 'Live site', href: 'https://pixel-studioweb.netlify.app/' },
      { label: 'GitHub', href: 'https://github.com/kathiravan762/pixel-studio-react' },
    ],
  },
  {
    title: 'Portfolio Backend API',
    type: 'REST API',
    status: 'Live',
    description:
      'Express and MongoDB API powering this portfolio gallery, profile data and AI captions, with Multer image uploads to Cloudinary and an admin-secret guard for write operations.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
    links: [
      { label: 'GitHub', href: 'https://github.com/kathiravan762/githubsuri' },
      { label: 'Health check', href: 'https://githubsuri.onrender.com/api/health' },
    ],
  },
];

const skillGroups = [
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Frontend', skills: ['React.js', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'] },
  { title: 'Database & Tools', skills: ['MySQL', 'MongoDB', 'Git & GitHub', 'Maven', 'Postman', 'Cloudinary'] },
];

const journey = [
  {
    period: '2026',
    title: 'BCA Graduate',
    place: 'Sri Sankara Baghavathi College, Kommadikottai',
    text: 'Completed a Bachelor of Computer Applications and moved into full-stack development with Java, React and modern web tooling.',
  },
  {
    period: 'Aug – Sep 2025',
    title: 'Frontend Developer Intern',
    place: 'Andum Technology',
    text: 'One-month MERN frontend internship building user interfaces and learning how a real product team ships features.',
  },
  {
    period: 'Training',
    title: 'Java Full Stack Development',
    place: 'QSpiders',
    text: 'Hands-on training in Java, Spring Boot, React and databases, alongside a Novitech Full Stack Development masterclass.',
  },
];

const moods = ['happy', 'nostalgic', 'excited', 'peaceful', 'adventurous', 'loving', 'proud', 'grateful'];

async function apiFetch(path, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  try {
    const response = await fetch(`${API_URL}${path}`, { ...options, signal: controller.signal });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function App() {
  const [view, setView] = useState(() => (window.location.hash === '#admin' ? 'admin' : 'home'));
  const [profile, setProfile] = useState(null);
  const [memories, setMemories] = useState([]);
  const [galleryState, setGalleryState] = useState('loading');
  const [notice, setNotice] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const loadContent = useCallback(async () => {
    setGalleryState('loading');
    try {
      const [profileData, memoryData] = await Promise.all([
        apiFetch('/api/profile'),
        apiFetch('/api/memories'),
      ]);
      setProfile(profileData);
      setMemories(Array.isArray(memoryData) ? memoryData : []);
      setGalleryState('ready');
    } catch {
      setGalleryState('error');
    }
  }, []);

  useEffect(() => {
    loadContent();
    const onHash = () => setView(window.location.hash === '#admin' ? 'admin' : 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [loadContent]);

  const profilePhoto = profile?.profilePhoto || 'https://github.com/kathiravan762.png';
  const bio =
    profile?.bio && !profile.bio.toLowerCase().includes('edit your profile')
      ? profile.bio
      : 'Fresher developer based in Chennai, building practical web applications with Java, Spring Boot, React and Node.js. I enjoy turning an idea into a working product — API, database, interface and deployment.';

  const goAdmin = () => {
    window.location.hash = 'admin';
    setView('admin');
    window.scrollTo({ top: 0 });
  };
  const goHome = () => {
    window.location.hash = '';
    setView('home');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <header className="nav">
        <button className="brand" onClick={goHome} aria-label="Kathiravan S home">
          <span className="brand-mark">K</span>
          <span>Kathiravan S</span>
        </button>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? '×' : '☰'}
        </button>
        <nav className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          <a href="#projects" onClick={() => { setView('home'); setMenuOpen(false); }}>Projects</a>
          <a href="#skills" onClick={() => { setView('home'); setMenuOpen(false); }}>Skills</a>
          <a href="#gallery" onClick={() => { setView('home'); setMenuOpen(false); }}>Gallery</a>
          <a href="#journey" onClick={() => { setView('home'); setMenuOpen(false); }}>Journey</a>
          <button className="nav-admin" onClick={() => { setMenuOpen(false); goAdmin(); }}>Admin</button>
        </nav>
      </header>

      {notice && <div className="notice" role="status">{notice}</div>}

      {view === 'admin' ? (
        <AdminPanel
          profile={profile}
          memories={memories}
          onBack={goHome}
          onChanged={loadContent}
          setNotice={setNotice}
        />
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow"><span className="dot" /> Open to work · Chennai / Tamil Nadu</p>
              <h1>Hi, I’m Kathiravan S.</h1>
              <h2>Java Full Stack &amp; React Developer</h2>
              <p className="hero-text">{bio}</p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">View my projects</a>
                <a className="button ghost" href="https://github.com/kathiravan762" target="_blank" rel="noreferrer">GitHub profile</a>
              </div>
              <div className="hero-stats" aria-label="Highlights">
                <div><strong>{projects.length}</strong><span>Featured projects</span></div>
                <div><strong>{memories.length || '—'}</strong><span>Live gallery posts</span></div>
                <div><strong>2026</strong><span>BCA graduate</span></div>
              </div>
            </div>
            <div className="hero-photo-wrap">
              <img className="hero-photo" src={optimizedImage(profilePhoto, 900)} alt="Kathiravan S" loading="eager" decoding="async" />
              <div className="photo-card">
                <strong>Currently building</strong>
                <span>FoodKart · Spring Boot + React + MySQL</span>
              </div>
            </div>
          </section>

          <section className="section" id="projects">
            <div className="section-head">
              <p className="eyebrow">Selected work</p>
              <h2>Projects</h2>
              <p>Real projects with live links and source code where available — including the backend powering this page.</p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-top">
                    <span className="project-number">0{index + 1}</span>
                    <span className="status">{project.status}</span>
                  </div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="chips">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="section alt" id="skills">
            <div className="section-head">
              <p className="eyebrow">What I work with</p>
              <h2>Skills</h2>
            </div>
            <div className="skill-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="chips large">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="gallery">
            <div className="section-head row">
              <div>
                <p className="eyebrow">Live from my backend</p>
                <h2>Gallery</h2>
                <p>These posts come live from my backend API. When I publish from the admin panel, they appear here.</p>
              </div>
              <button className="button ghost dark" onClick={loadContent}>Refresh</button>
            </div>

            {galleryState === 'loading' && (
              <div className="gallery-grid" aria-label="Loading gallery">
                {[1, 2, 3].map((item) => <div className="skeleton" key={item} />)}
              </div>
            )}
            {galleryState === 'error' && (
              <div className="empty">
                <h3>Gallery is waking up</h3>
                <p>The free backend can take a little while to respond after sleeping, or this domain may not be allowed by its CORS settings yet.</p>
                <button className="button primary" onClick={loadContent}>Try again</button>
              </div>
            )}
            {galleryState === 'ready' && memories.length === 0 && (
              <div className="empty">
                <h3>No posts yet</h3>
                <p>Use the admin panel to publish the first image post.</p>
              </div>
            )}
            {galleryState === 'ready' && memories.length > 0 && (
              <div className="gallery-grid">
                {memories.map((memory) => (
                  <article className="memory-card" key={memory._id}>
                    <img src={optimizedImage(memory.photoUrl, 800)} alt={memory.title || 'Gallery post'} loading="lazy" decoding="async" />
                    <div className="memory-body">
                      <div className="memory-meta">
                        <span>{formatDate(memory.date)}</span>
                        {memory.location && <span>{memory.location}</span>}
                      </div>
                      <h3>{memory.title}</h3>
                      {(memory.description || memory.aiCaption) && <p>{memory.description || memory.aiCaption}</p>}
                      {memory.tags?.length > 0 && (
                        <div className="chips">{memory.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="section alt" id="journey">
            <div className="section-head">
              <p className="eyebrow">Education &amp; experience</p>
              <h2>My journey</h2>
            </div>
            <div className="timeline">
              {journey.map((item) => (
                <article key={item.title}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <strong>{item.place}</strong>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="contact">
            <p className="eyebrow light">Let’s build something</p>
            <h2>Looking for a fresher Java / React developer?</h2>
            <p>I’m based in Vadapalani, Chennai and open to entry-level Java Developer, React Developer, Frontend Developer and Java Full Stack roles.</p>
            <a className="button primary" href="https://github.com/kathiravan762" target="_blank" rel="noreferrer">Connect on GitHub</a>
          </section>
        </main>
      )}

      <footer>
        <span>© {new Date().getFullYear()} Kathiravan S</span>
        <span>React frontend · Existing Node.js / MongoDB backend</span>
      </footer>
    </div>
  );
}

function AdminPanel({ profile, memories, onBack, onChanged, setNotice }) {
  const [secret, setSecret] = useState('');
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState('upload');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [photos, setPhotos] = useState([]);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [profileForm, setProfileForm] = useState({ name: '', tagline: '', bio: '' });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (profile) {
      setProfileForm({
        name: profile.name || '',
        tagline: profile.tagline || '',
        bio: profile.bio || '',
      });
    }
  }, [profile]);

  useEffect(() => () => photos.forEach((photo) => URL.revokeObjectURL(photo.preview)), [photos]);

  const login = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret }),
      });
      setAuthed(true);
    } catch (err) {
      setError(err.message === 'Failed to fetch'
        ? 'Could not reach the backend. Check the API URL and backend CORS settings for this domain.'
        : 'Wrong admin secret, or the backend is still waking up. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const addPhotos = (files) => {
    const images = [...files].filter((file) => file.type.startsWith('image/'));
    setPhotos((current) => [
      ...current,
      ...images.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        title: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
        description: '',
        date: new Date().toISOString().split('T')[0],
        location: '',
        mood: 'happy',
        tags: '',
        aiCaption: '',
      })),
    ]);
  };

  const updatePhoto = (index, field, value) => {
    setPhotos((current) => current.map((photo, photoIndex) => (
      photoIndex === index ? { ...photo, [field]: value } : photo
    )));
  };

  const removePhoto = (index) => {
    setPhotos((current) => current.filter((_, photoIndex) => photoIndex !== index));
    setCurrentPhoto((current) => Math.max(0, Math.min(current, photos.length - 2)));
  };

  const generateCaption = async () => {
    const photo = photos[currentPhoto];
    if (!photo) return;
    setBusy(true);
    setError('');
    try {
      const data = await apiFetch('/api/ai/caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: photo.title || 'Memory',
          description: photo.description,
          date: photo.date,
          mood: photo.mood,
          location: photo.location,
        }),
      });
      updatePhoto(currentPhoto, 'aiCaption', data.caption || '');
    } catch {
      setError('AI caption is unavailable right now. You can still publish without it.');
    } finally {
      setBusy(false);
    }
  };

  const publish = async (event) => {
    event.preventDefault();
    if (!photos.length) return setError('Please choose at least one image.');
    const incomplete = photos.findIndex((photo) => !photo.title.trim() || !photo.date);
    if (incomplete >= 0) {
      setCurrentPhoto(incomplete);
      return setError(`Image ${incomplete + 1}: title and date are required.`);
    }
    setBusy(true);
    setError('');
    let published = 0;
    try {
      for (const photo of photos) {
        const data = new FormData();
        data.append('photo', photo.file);
        data.append('title', photo.title.trim());
        data.append('description', photo.description);
        data.append('date', photo.date);
        data.append('location', photo.location);
        data.append('mood', photo.mood);
        data.append('aiCaption', photo.aiCaption);
        data.append('tags', JSON.stringify(photo.tags.split(',').map((tag) => tag.trim()).filter(Boolean)));
        await apiFetch('/api/memories', {
          method: 'POST',
          headers: { 'x-admin-secret': secret },
          body: data,
        });
        published += 1;
      }
      setPhotos([]);
      setCurrentPhoto(0);
      setNotice(`${published} image post${published > 1 ? 's' : ''} published successfully.`);
      await onChanged();
      setTab('manage');
    } catch (err) {
      setError(published
        ? `${published} post(s) published, then an error stopped the rest: ${err.message}`
        : `Publish failed: ${err.message}`);
      await onChanged();
    } finally {
      setBusy(false);
    }
  };

  const removeMemory = async (memory) => {
    if (!window.confirm(`Delete “${memory.title}”?`)) return;
    setBusy(true);
    try {
      await apiFetch(`/api/memories/${memory._id}`, {
        method: 'DELETE',
        headers: { 'x-admin-secret': secret },
      });
      setNotice('Post deleted.');
      await onChanged();
    } catch (err) {
      setError(`Delete failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const toggleFavorite = async (memory) => {
    setBusy(true);
    try {
      await apiFetch(`/api/memories/${memory._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
        body: JSON.stringify({ isFavorite: !memory.isFavorite }),
      });
      await onChanged();
    } catch (err) {
      setError(`Update failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = new FormData();
      data.append('name', profileForm.name);
      data.append('tagline', profileForm.tagline);
      data.append('bio', profileForm.bio);
      data.append('musicEnabled', 'false');
      if (profilePhoto) data.append('profilePhoto', profilePhoto);
      await apiFetch('/api/profile', {
        method: 'PUT',
        headers: { 'x-admin-secret': secret },
        body: data,
      });
      setNotice('Profile updated successfully.');
      await onChanged();
    } catch (err) {
      setError(`Profile update failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const previewCount = useMemo(() => photos.length, [photos]);

  if (!authed) {
    return (
      <main className="admin-shell narrow">
        <button className="back" onClick={onBack}>← Back to portfolio</button>
        <section className="admin-card login-card">
          <div className="lock" aria-hidden="true">🔐</div>
          <h1>Admin Panel</h1>
          <p>Enter your admin secret to post and manage gallery images.</p>
          <form onSubmit={login}>
            <label>
              Admin secret
              <input
                type="password"
                value={secret}
                onChange={(event) => setSecret(event.target.value)}
                placeholder="Enter ADMIN_SECRET"
                autoComplete="current-password"
                required
              />
            </label>
            {error && <p className="error">{error}</p>}
            <button className="button primary full" disabled={busy}>{busy ? 'Checking…' : 'Enter admin panel'}</button>
          </form>
          <small>The secret stays only in this page’s memory and is cleared when you leave or refresh.</small>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <div className="admin-head">
        <div>
          <button className="back" onClick={onBack}>← Back to portfolio</button>
          <h1>Admin Panel</h1>
          <p>Post images exactly like before, manage gallery content and update your profile.</p>
        </div>
        <button className="button ghost dark" onClick={() => { setSecret(''); setAuthed(false); }}>Logout</button>
      </div>

      <div className="tabs" role="tablist" aria-label="Admin sections">
        {[
          ['upload', '📸 Post images'],
          ['manage', '🗂 Manage posts'],
          ['profile', '👤 Edit profile'],
        ].map(([value, label]) => (
          <button key={value} className={tab === value ? 'active' : ''} onClick={() => setTab(value)}>{label}</button>
        ))}
      </div>

      {error && <p className="error banner">{error}</p>}

      {tab === 'upload' && (
        <form className="admin-card" onSubmit={publish}>
          <div
            className="dropzone"
            onClick={() => fileRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => { event.preventDefault(); addPhotos(event.dataTransfer.files); }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(event) => addPhotos(event.target.files)}
            />
            <span aria-hidden="true">📸</span>
            <strong>Drag &amp; drop images, or click to select</strong>
            <small>JPG, PNG or WebP · up to 15MB each · multiple images supported</small>
          </div>

          {photos.length > 0 && (
            <>
              <div className="preview-grid">
                {photos.map((photo, index) => (
                  <figure
                    key={`${photo.file.name}-${index}`}
                    className={index === currentPhoto ? 'selected' : ''}
                    onClick={() => setCurrentPhoto(index)}
                  >
                    <img src={photo.preview} alt={photo.title} />
                    <figcaption>{index + 1}. {photo.title || 'Untitled'}</figcaption>
                    <button
                      type="button"
                      aria-label={`Remove image ${index + 1}`}
                      onClick={(event) => { event.stopPropagation(); removePhoto(index); }}
                    >×</button>
                  </figure>
                ))}
              </div>

              {photos[currentPhoto] && (
                <>
                  <h2 className="photo-editor-title">Image {currentPhoto + 1} / {photos.length}</h2>
                  <div className="form-grid">
                    <label className="wide">
                      Title *
                      <input required value={photos[currentPhoto].title} onChange={(e) => updatePhoto(currentPhoto, 'title', e.target.value)} placeholder="Post title" />
                    </label>
                    <label>
                      Date *
                      <input type="date" required value={photos[currentPhoto].date} onChange={(e) => updatePhoto(currentPhoto, 'date', e.target.value)} />
                    </label>
                    <label>
                      Location
                      <input value={photos[currentPhoto].location} onChange={(e) => updatePhoto(currentPhoto, 'location', e.target.value)} placeholder="Chennai" />
                    </label>
                    <label>
                      Mood
                      <select value={photos[currentPhoto].mood} onChange={(e) => updatePhoto(currentPhoto, 'mood', e.target.value)}>
                        {moods.map((mood) => <option key={mood} value={mood}>{mood}</option>)}
                      </select>
                    </label>
                    <label>
                      Tags (comma separated)
                      <input value={photos[currentPhoto].tags} onChange={(e) => updatePhoto(currentPhoto, 'tags', e.target.value)} placeholder="project, react, chennai" />
                    </label>
                    <label className="wide">
                      Description
                      <textarea rows="4" value={photos[currentPhoto].description} onChange={(e) => updatePhoto(currentPhoto, 'description', e.target.value)} placeholder="Tell the story behind this post…" />
                    </label>
                    <label className="wide">
                      AI caption
                      <textarea rows="3" value={photos[currentPhoto].aiCaption} onChange={(e) => updatePhoto(currentPhoto, 'aiCaption', e.target.value)} placeholder="Generate one, or write your own" />
                    </label>
                  </div>
                </>
              )}
            </>
          )}
          <div className="form-actions">
            <button type="button" className="button ghost dark" onClick={generateCaption} disabled={busy || !photos.length}>✦ Generate AI caption</button>
            <button className="button primary" disabled={busy || !photos.length}>
              {busy ? 'Publishing…' : `Publish ${previewCount || ''} image${previewCount === 1 ? '' : 's'}`}
            </button>
          </div>
        </form>
      )}

      {tab === 'manage' && (
        <section className="admin-card">
          <h2>Published posts ({memories.length})</h2>
          {memories.length === 0 ? <p>No posts found. Publish an image first.</p> : (
            <div className="manage-list">
              {memories.map((memory) => (
                <article key={memory._id}>
                  <img src={optimizedImage(memory.photoUrl, 400)} alt={memory.title} loading="lazy" decoding="async" />
                  <div>
                    <strong>{memory.title}</strong>
                    <span>{formatDate(memory.date)}{memory.location ? ` · ${memory.location}` : ''}</span>
                  </div>
                  <button className="small" onClick={() => toggleFavorite(memory)} disabled={busy}>
                    {memory.isFavorite ? '★ Favourite' : '☆ Favourite'}
                  </button>
                  <button className="small danger" onClick={() => removeMemory(memory)} disabled={busy}>Delete</button>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'profile' && (
        <form className="admin-card" onSubmit={saveProfile}>
          <h2>Edit profile</h2>
          <div className="form-grid">
            <label>
              Name
              <input value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
            </label>
            <label>
              Tagline
              <input value={profileForm.tagline} onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })} placeholder="Java Full Stack Developer" />
            </label>
            <label className="wide">
              Bio
              <textarea rows="5" value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} />
            </label>
            <label className="wide">
              Profile photo
              <input type="file" accept="image/*" onChange={(e) => setProfilePhoto(e.target.files[0] || null)} />
            </label>
          </div>
          <div className="form-actions">
            <button className="button primary" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
          </div>
        </form>
      )}
    </main>
  );
}
