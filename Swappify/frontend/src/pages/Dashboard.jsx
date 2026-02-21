import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import ChatPanel from "../components/ChatPanel";
import "./Dashboard.css"; 

export default function Dashboard() {
  const [teach, setTeach] = useState("");
  const [learn, setLearn] = useState("");
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);
  const [skills, setSkills] = useState([]);
  const [_matches, _setMatches] = useState([]); 
  const [incoming, setIncoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSkill, setNewSkill] = useState("");
  const [newSkillType, setNewSkillType] = useState("knows");
  
  // Suggestion States
  const [learnSuggestions, setLearnSuggestions] = useState([]);
  const [teachSuggestions, setTeachSuggestions] = useState([]);
  const [showLearnSuggestions, setShowLearnSuggestions] = useState(false);
  const [showTeachSuggestions, setShowTeachSuggestions] = useState(false);

  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);

  const navigate = useNavigate();

  // --- 1. CALCULATE PROGRESS ---
  const progressPercentage = Math.min(_matches.length * 25, 100);

  // --- 2. API FUNCTIONS ---
  const findSwap = async () => {
    try {
      const res = await API.post("/find-swap", { teach, learn });
      setResults(res.data);
    } catch (err) { console.error(err); }
  };

  const searchSkills = async (query, type) => {
    if (!query || query.length < 1) {
      if (type === 'learn') setLearnSuggestions([]);
      if (type === 'teach') setTeachSuggestions([]);
      return;
    }
    try {
      const res = await API.get('/skills/search', { params: { q: query } });
      if (type === 'learn') { 
        setLearnSuggestions(res.data); 
        setShowLearnSuggestions(true); 
      } else { 
        setTeachSuggestions(res.data); 
        setShowTeachSuggestions(true); 
      }
    } catch (err) { console.error(err); }
  };

  const selectSkill = (skill, type) => {
    if (type === 'learn') { 
      setLearn(skill.name); 
      setShowLearnSuggestions(false); 
    } else { 
      setTeach(skill.name); 
      setShowTeachSuggestions(false); 
    }
  };

  // --- FIX: ADD SKILL FUNCTION ---
  const addSkill = async () => {
    if (!newSkill || newSkill.trim() === "") {
        alert("Please type a skill name first!"); 
        return;
    }
    try {
      const res = await API.post("/skills", { skill_name: newSkill, type: newSkillType });
      setSkills([...skills, res.data]);
      setNewSkill("");
    } catch (err) { console.error(err); }
  };

  const sendRequest = async (receiverId) => {
    try {
      await API.post("/swap-request", { 
        receiver_id: receiverId, 
        teach_skill: teach, 
        learn_skill: learn 
      });
      alert("Swap request sent!");
    } catch (err) { console.error(err); }
  };

  const acceptRequest = async (id) => {
    try {
      const res = await API.post(`/swap-request/${id}/accept`);
      setIncoming(prev => prev.map(r => r.id === id ? { ...r, status: 'accepted', sender: res.data.sender } : r));
      API.get("/matches").then(res => _setMatches(Array.isArray(res.data) ? res.data : [])).catch(e => console.log(e));
    } catch (err) { console.error(err); }
  };

  const rejectRequest = async (id) => {
    try {
        await API.post(`/swap-request/${id}/reject`);
        setIncoming(incoming.filter(r => r.id !== id));
    } catch (err) { console.error(err); }
  };

  const deleteSkill = async (id) => {
    try {
      await API.delete(`/skills/${id}`);
      setSkills(skills.filter(s => s.id !== id));
    } catch (err) { console.error(err); }
  };

  // --- 3. LOAD DATA ---
  useEffect(() => {
    API.get("/me")
      .then(res => setUser(res.data))
      .catch(() => navigate("/login"))
      .finally(() => setLoading(false));
  }, [navigate]);

  // Listen for profile updates (so avatar updates live across pages)
  useEffect(() => {
    const handler = () => {
      API.get('/me').then(res => setUser(res.data)).catch(e => console.error(e));
    };
    window.addEventListener('profile-updated', handler);
    return () => window.removeEventListener('profile-updated', handler);
  }, []);

  useEffect(() => {
    if (!user) return;
    API.get("/skills").then(res => setSkills(res.data)).catch(e => console.log(e));
    API.get("/matches").then(res => _setMatches(Array.isArray(res.data) ? res.data : [])).catch(e => console.log(e));
    API.get("/swap-requests/incoming").then(res => setIncoming(res.data)).catch(e => console.log(e));
  }, [user]);

  if (loading) return <div className="spinner">Loading...</div>;
  if (!user) return null;

  return (
    <div className="dashboard-container">
      
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="brand">
          <i className="fa-solid fa-circle-nodes" style={{color: '#4fd1c5'}}></i> Swappify
        </div>
        <div className="nav-links">
          {/* 1. Learn (Dashboard) */}
          <div className="nav-item" onClick={() => navigate('/dashboard')}>
            <i className="fa-solid fa-graduation-cap"></i> Learn
          </div>
          
          <div className="nav-item" onClick={() => navigate('/swap')}><i className="fa-solid fa-right-left"></i> Swaps</div>
          <div className="nav-item active"><i className="fa-solid fa-magnifying-glass"></i> My Swaps</div>
          
          {/* 2. PROFILE (NOW CLICKABLE!) */}
          <div className="nav-item" onClick={() => navigate(`/profile/${user.id}`)}>
            <i className="fa-solid fa-user"></i> Profile
          </div>
          
          <div className="nav-item"><i className="fa-solid fa-gear"></i> Settings</div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="main-content">
        
        {/* Header */}
        <div className="header">
            <div className="header-actions">
            <i className="fa-regular fa-bell notification-icon"></i>
            <div className="user-pill" style={{cursor: 'pointer'}} onClick={() => navigate(`/profile/${user.id}`)}>
                <span>{user.name}</span>
                { (user.profile_photo_url || user.photo_url) ? (
                  <img src={user.profile_photo_url || user.photo_url} alt={user.name} className="avatar-small-img" />
                ) : (
                  <div className="avatar-small">{user.name.charAt(0).toUpperCase()}</div>
                ) }
            </div>
          </div>
        </div>

        {/* CENTERED GRID */}
        <div className="dashboard-grid">
          
          {/* LEFT COLUMN */}
          <div className="col-main">
            
            {/* WIDGET: SKILL MATCHMAKER */}
            <div className="glass-card hero-card">
              <h3 className="card-title">Skill Matchmaker</h3>
              <div className="matchmaker-inputs">
                
                {/* Search Learn */}
                <div className="search-group">
                  <input className="custom-input" placeholder="I want to learn..." value={learn}
                    onChange={e => { setLearn(e.target.value); searchSkills(e.target.value, 'learn'); }}
                    onBlur={() => setTimeout(() => setShowLearnSuggestions(false), 200)}
                    onFocus={() => learn && setShowLearnSuggestions(true)}
                  />
                  <i className="fa-solid fa-magnifying-glass search-icon"></i>
                  {showLearnSuggestions && learnSuggestions.length > 0 && (
                    <div className="suggestions-box">
                      {learnSuggestions.map(s => (
                        <div key={s.id} className="suggestion-item" onClick={() => selectSkill(s, 'learn')}>
                          {s.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Search Teach */}
                <div className="search-group">
                  <input className="custom-input" placeholder="I can teach..." value={teach}
                    onChange={e => { setTeach(e.target.value); searchSkills(e.target.value, 'teach'); }}
                    onBlur={() => setTimeout(() => setShowTeachSuggestions(false), 200)}
                    onFocus={() => teach && setShowTeachSuggestions(true)}
                  />
                  <i className="fa-solid fa-magnifying-glass search-icon"></i>
                   {showTeachSuggestions && teachSuggestions.length > 0 && (
                    <div className="suggestions-box">
                      {teachSuggestions.map(s => (
                        <div key={s.id} className="suggestion-item" onClick={() => selectSkill(s, 'teach')}>
                          {s.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button className="find-btn" onClick={findSwap}>FIND MY SWAP</button>
              </div>
            </div>

            {/* WIDGET: MATCH RESULTS */}
            {results.length > 0 && (
              <div className="glass-card">
                <h3 className="card-title">Match Results</h3>
                {results.map(u => (
                  <div key={u.id} className="match-item">
                    <span>{u.name}</span>
                    <div>
                        <Link to={`/profile/${u.id}`}><button className="action-btn">View</button></Link>
                        <button className="action-btn" onClick={() => sendRequest(u.id)}>Request</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* WIDGET: INCOMING REQUESTS */}
            <div className="glass-card">
              <h3 className="card-title">Incoming Requests</h3>
              {incoming.length === 0 ? <p style={{color:'#8898aa', fontSize:'14px'}}>No incoming requests</p> : (
                incoming.map(r => (
                  <div key={r.id} className="match-item">
                    <div>
                        <strong>{r.sender.name}</strong> <br/>
                        <small>Wants: {r.learn_skill}</small>
                    </div>
                    <div>
                      {r.status === "pending" && (
                        <>
                          <button className="action-btn" onClick={() => acceptRequest(r.id)}>Accept</button>
                          <button className="action-btn delete-btn" onClick={() => rejectRequest(r.id)}>Reject</button>
                        </>
                      )}
                      {r.status === "accepted" && <span style={{color: '#4fd1c5'}}>Accepted</span>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-side">
            
            {/* WIDGET: PROGRESS TRACKER */}
            <div className="glass-card">
                <h3 className="card-title">Progress</h3>
                <p style={{fontSize:'12px', color:'#a0aec0', marginBottom:'15px'}}>Tracking your learning & teaching</p>
                <div className="progress-container">
                    <div className="circle-wrap" style={{background: `conic-gradient(#4fd1c5 ${progressPercentage}%, rgba(255,255,255,0.1) 0)`}}>
                        <div className="circle-inner">{progressPercentage}%</div>
                    </div>
                    <p style={{fontSize:'13px'}}>{_matches.length} Active Swaps</p>
                </div>
            </div>

            {/* WIDGET: MY SKILLS */}
            <div className="glass-card">
                <h3 className="card-title">My Skills</h3>
                
                <h4 style={{fontSize: '13px', marginTop: '10px', color: '#a0aec0'}}>I Know:</h4>
                <div style={{marginBottom: '10px'}}>
                    {skills?.filter(s => s.type === "knows").map(s => (
                        <div key={s.id} className="skill-tag">
                            {s.skill_name} <i className="fa-solid fa-xmark" style={{marginLeft:5, cursor:'pointer'}} onClick={() => deleteSkill(s.id)}></i>
                        </div>
                    ))}
                </div>

                <h4 style={{fontSize: '13px', marginTop: '10px', color: '#a0aec0'}}>Want to Learn:</h4>
                <div style={{marginBottom: '15px'}}>
                    {skills?.filter(s => s.type === "wants_to_learn").map(s => (
                        <div key={s.id} className="skill-tag">
                            {s.skill_name} <i className="fa-solid fa-xmark" style={{marginLeft:5, cursor:'pointer'}} onClick={() => deleteSkill(s.id)}></i>
                        </div>
                    ))}
                </div>

                <div style={{display:'flex', gap:'5px', marginTop:'10px'}}>
                     <input className="custom-input" style={{padding:'10px'}} placeholder="Add skill..." value={newSkill} onChange={e => setNewSkill(e.target.value)} />
                     <button className="action-btn" onClick={addSkill} style={{fontSize:'18px'}}>+</button>
                </div>
                 <select className="custom-input" style={{padding:'10px', marginTop:'5px', width:'100%'}} value={newSkillType} onChange={e => setNewSkillType(e.target.value)}>
                    <option value="knows">I Know</option>
                    <option value="wants_to_learn">Want to learn</option>
                  </select>
            </div>

          </div>
        </div>
      </div>

      {/* --- FLOATING CHAT WIDGET --- */}
      <div className="chat-wrapper">
        <div className={`chat-popup ${isChatOpen ? 'open' : ''}`}>
             <div className="chat-header">
                <h3>Chat</h3>
                <i className="fa-solid fa-xmark" onClick={() => setIsChatOpen(false)} style={{cursor:'pointer'}}></i>
             </div>
             <div className="chat-body">
                 <ChatPanel user={user} />
             </div>
        </div>
        <button className="chat-fab" onClick={() => setIsChatOpen(!isChatOpen)}>
            {isChatOpen ? <i className="fa-solid fa-chevron-down"></i> : <i className="fa-regular fa-comment-dots"></i>}
        </button>
      </div>

    </div>
  );
}