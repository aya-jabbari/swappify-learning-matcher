import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import EditProfile from "../components/EditProfile"; 
import "../styles/Profile.css";

export default function Profile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
    useEffect(() => {
        API.get("/me").then(res => setCurrentUser(res.data)).catch(err => console.error(err));
    }, []);

    const fetchProfile = () => {
        setLoading(true);
        API.get(`/user/${userId}`)
            .then(res => {
                setProfile(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => { fetchProfile(); }, [userId]);

    useEffect(() => {
        const handleProfileUpdated = () => {
            fetchProfile();
        };

        window.addEventListener("profile-updated", handleProfileUpdated);

        return () => {
            window.removeEventListener("profile-updated", handleProfileUpdated);
        };
    }, []);

  const startChat = async () => {
    try {
      await API.post(`/conversations/start/${userId}`);
      navigate('/dashboard');
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading-screen">Chargement...</div>;
  if (!profile) return <div className="error-screen">Profil non trouvé</div>;

  const isMyProfile = currentUser && currentUser.id === profile.id;
  
  // LOGIC: Pro Member if they have more than 5 ratings and an average > 4.0
  const isPro = profile.rating_count >= 5 && profile.rating_avg >= 4.0;

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div className="brand">Swappify</div>
        <div className="nav-links">
          <div className="nav-item" onClick={() => navigate('/dashboard')}><i className="fa-solid fa-graduation-cap"></i> Learn</div>
          <div className="nav-item" onClick={() => navigate('/swap')}><i className="fa-solid fa-right-left"></i> Swaps</div>
          <div className="nav-item"><i className="fa-solid fa-magnifying-glass"></i> My Swaps</div>
          <div className="nav-item active"><i className="fa-solid fa-user"></i> Profile</div>
          <div className="nav-item"><i className="fa-solid fa-gear"></i> Settings</div>
        </div>
      </div>

      <div className="main-content">
        <div className="glass-card profile-header-card">
            <div className="profile-identity">
                <div className="profile-avatar-large">
                    {profile.profile_photo_url ? (
                        <img src={profile.profile_photo_url} alt="Profile" className="avatar-img" />
                    ) : (
                        profile.name.charAt(0).toUpperCase()
                    )}
                </div>
                <div className="profile-text">
                    <h1>{profile.name}</h1>
                    <div className="badges">
                        {isPro && <span className="badge-pro">Pro Member</span>}
                        <div className="rating-pill">
                            ★ {profile.rating_avg ? profile.rating_avg.toFixed(1) : "New"} 
                            <span style={{opacity:0.7, fontSize:'12px', marginLeft:'5px'}}>({profile.rating_count} avis)</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="profile-actions">
                {isMyProfile ? (
                    <button className="edit-btn" onClick={() => setShowEdit(true)}>
                        <i className="fa-solid fa-pen"></i> Edit Profile
                    </button>
                ) : (
                    <button className="message-btn" onClick={startChat}>
                        <i className="fa-solid fa-comment"></i> Message
                    </button>
                )}
            </div>
        </div>

        <div className="profile-grid">
            {/* DYNAMIC SKILLS WITH BARS */}
            <div className="glass-card">
                <h3 className="card-title">Skills Mastery</h3>
                
                <h4 className="skill-section-title">Can Teach:</h4>
                <div className="skills-display-list">
                    {profile.skills?.filter(s => s.type === 'knows').length === 0 && <span className="empty-text">No skills listed.</span>}
                    {profile.skills?.filter(s => s.type === 'knows').map(s => (
                        <div key={s.id} className="skill-mastery-row">
                            <div className="skill-info">
                                <span>{s.skill_name}</span>
                                <span>{s.level || 50}%</span>
                            </div>
                            <div className="progress-bar-container">
                                <div className="progress-bar-fill teach" style={{width: `${s.level || 50}%`}}></div>
                            </div>
                        </div>
                    ))}
                </div>

                <h4 className="skill-section-title" style={{marginTop:'25px'}}>Wants to Learn:</h4>
                <div className="skills-display-list">
                     {profile.skills?.filter(s => s.type === 'wants_to_learn').length === 0 && <span className="empty-text">No goals listed.</span>}
                    {profile.skills?.filter(s => s.type === 'wants_to_learn').map(s => (
                        <div key={s.id} className="skill-mastery-row">
                            <div className="skill-info">
                                <span>{s.skill_name}</span>
                                <span>{s.level || 50}%</span>
                            </div>
                            <div className="progress-bar-container">
                                <div className="progress-bar-fill learn" style={{width: `${s.level || 50}%`}}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass-card">
                <h3 className="card-title">About</h3>
                <p className="bio-text">{profile.bio || "This user hasn't written a bio yet."}</p>
                <div className="details-list">
                    {profile.education && <div className="detail-row"><i className="fa-solid fa-school"></i><span>{profile.education}</span></div>}
                    {profile.email && <div className="detail-row"><i className="fa-solid fa-envelope"></i><span>{profile.email}</span></div>}
                    {profile.phone && <div className="detail-row"><i className="fa-solid fa-phone"></i><span>{profile.phone}</span></div>}
                </div>
            </div>
        </div>

        <div className="glass-card">
             <h3 className="card-title">Ratings & Reviews</h3>
             {profile.ratings && profile.ratings.length > 0 ? (
                 <div className="reviews-grid">
                     {profile.ratings.map(rating => (
                         <div key={rating.id} className="review-item">
                             <div className="review-top">
                                 <strong>{rating.rater.name}</strong>
                                 <span className="stars">{"★".repeat(rating.score)}</span>
                             </div>
                             <p>{rating.comment}</p>
                             <small>{new Date(rating.created_at).toLocaleDateString()}</small>
                         </div>
                     ))}
                 </div>
             ) : ( <p className="empty-text">No reviews yet.</p> )}
        </div>
      </div>
            {showEdit && <EditProfile onClose={() => setShowEdit(false)} onSaved={() => { fetchProfile(); setShowEdit(false); }} />}
    </div>
  );
}