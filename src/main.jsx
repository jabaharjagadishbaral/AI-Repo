import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, ArrowDownToLine, ArrowRight, AudioLines, Bell, Check, ChevronDown,
  CircleHelp, Clapperboard, Clock3, Command, Compass, Film, FolderOpen,
  ImagePlus, Layers3, LayoutDashboard, Menu, MessageSquare, MoreHorizontal,
  Plus, Play, Search, Settings2, Sparkles, Upload, WandSparkles, X, Zap
} from "lucide-react";
import "./styles.css";

const examples = [
  { title: "A world beyond the clouds", type: "Text to video", time: "2 min ago", color: "lavender", duration: "00:08", prompt: "A lone explorer standing above a sea of clouds at sunrise, cinematic wide shot" },
  { title: "Neon city after dark", type: "Image to video", time: "Yesterday", color: "pink", duration: "00:06", prompt: "A futuristic city street glowing with neon signs in the rain, slow camera movement" },
  { title: "Ocean of possibilities", type: "Text to video", time: "Yesterday", color: "ocean", duration: "00:10", prompt: "Aerial cinematic shot of turquoise ocean waves meeting a quiet tropical island" },
];

function App() {
  const [active, setActive] = useState("Create");
  const [mode, setMode] = useState("Text to video");
  const [prompt, setPrompt] = useState("");
  const [ratio, setRatio] = useState("16:9");
  const [duration, setDuration] = useState("5 seconds");
  const [quality, setQuality] = useState("1080p");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projects, setProjects] = useState(examples);
  const inputRef = useRef(null);

  const chooseFile = (event) => {
    const selected = event.target.files?.[0];
    if (selected) setFile({ name: selected.name, url: URL.createObjectURL(selected) });
  };

  const generate = () => {
    if (!prompt.trim() && !file) {
      setNotice("Add a prompt or upload an image to get started.");
      return;
    }
    setBusy(true);
    setNotice("Demo mode: connect your video-generation API to create real videos.");
    window.setTimeout(() => {
      setBusy(false);
      setProjects((current) => [{
        title: prompt.trim().slice(0, 38) || "Image-to-video concept",
        type: mode,
        time: "Just now",
        color: "ocean",
        duration: "—",
        prompt: prompt.trim()
      }, ...current]);
    }, 900);
  };

  const navGroups = [
    { label: "WORKSPACE", items: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "Create", icon: WandSparkles },
      { name: "Explore", icon: Compass },
      { name: "My projects", icon: FolderOpen, count: projects.length },
    ]},
    { label: "PREFERENCES", items: [
      { name: "Settings", icon: Settings2 },
      { name: "Help center", icon: CircleHelp },
    ]},
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <img src="/superhumanly-logo.jpg" alt="Superhumanly AI logo" className="brand-logo" />
          <div className="brand-copy"><span>SUPERHUMANLY</span><b>AI STUDIO</b></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <button className="workspace-switch">
          <span className="workspace-mark"><Sparkles size={15}/></span>
          <span><b>Personal workspace</b><small>Free plan</small></span>
          <ChevronDown size={15} className="muted"/>
        </button>
        <button className="new-project" onClick={() => { setActive("Create"); setMobileOpen(false); }}>
          <Plus size={17}/> New creation <span>⌘ K</span>
        </button>
        <nav className="navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}>
            <p className="nav-label">{group.label}</p>
            {group.items.map(({ name, icon: Icon, count }) => (
              <button key={name} className={`nav-item ${active === name ? "active" : ""}`} onClick={() => { setActive(name); setMobileOpen(false); }}>
                <Icon size={17}/><span>{name}</span>{count !== undefined && <small>{count}</small>}
              </button>
            ))}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="credits-card">
            <div className="credits-top"><span><Zap size={14}/> Generation credits</span><b>24 / 50</b></div>
            <div className="credit-track"><i/></div>
            <p>Your creative runway is looking good.</p>
            <button onClick={() => setNotice("Plans and billing will be available when account services are connected.")}>Explore plans <ArrowRight size={13}/></button>
          </div>
          <div className="profile">
            <div className="avatar">S</div><div><b>Studio account</b><small>Creator workspace</small></div><MoreHorizontal size={18} className="muted"/>
          </div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="top-left">
            <button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={19}/></button>
            <div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div>
          </div>
          <div className="top-actions">
            <div className="status-pill"><i/> All systems operational</div>
            <button className="icon-button" aria-label="Search"><Search size={18}/></button>
            <button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="page-content">
          {active === "Create" ? (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><span/> YOUR CREATIVE STUDIO</div>
                  <h1>Make something<br/><em>extraordinary.</em></h1>
                  <p className="intro">A thought, a frame, a whole new world. Bring your ideas to life with AI.</p>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
                  <div className="art-core"><Sparkles size={31}/></div>
                  <div className="art-dot dot-one"/><div className="art-dot dot-two"/><div className="art-dot dot-three"/>
                </div>
              </section>

              <section className="studio-card">
                <div className="studio-heading">
                  <div><div className="section-kicker">START CREATING</div><h2>What will you create today?</h2></div>
                  <div className="beta-tag"><Sparkles size={12}/> AI CREATION</div>
                </div>
                <div className="mode-tabs">
                  <button className={mode === "Text to video" ? "selected" : ""} onClick={() => setMode("Text to video")}><MessageSquare size={16}/> Text to video</button>
                  <button className={mode === "Image to video" ? "selected" : ""} onClick={() => setMode("Image to video")}><ImagePlus size={16}/> Image to video</button>
                  <button className={mode === "Video tools" ? "selected" : ""} onClick={() => setMode("Video tools")}><Film size={16}/> Video tools <span className="soon">SOON</span></button>
                </div>
                <div className="prompt-panel">
                  {mode === "Image to video" && (
                    <div className="upload-zone" onClick={() => inputRef.current?.click()}>
                      {file?.url ? <img src={file.url} alt="Selected upload" className="upload-preview"/> : <div className="upload-placeholder"><div className="upload-icon"><Upload size={19}/></div><b>Drop an image to animate</b><span>or browse files · PNG, JPG, WEBP</span></div>}
                      <input ref={inputRef} type="file" accept="image/*" hidden onChange={chooseFile}/>
                      {file && <span className="file-name">{file.name}</span>}
                    </div>
                  )}
                  <label className="prompt-label" htmlFor="prompt">DESCRIBE YOUR VISION</label>
                  <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={mode === "Image to video" ? "Describe how you want your image to move..." : "A cinematic shot of a futuristic city at golden hour, flying vehicles drifting between towering glass buildings..."} />
                  <div className="prompt-footer">
                    <span><Sparkles size={13}/> Be descriptive for better results</span>
                    <span>{prompt.length} / 2,000</span>
                  </div>
                </div>
                <div className="settings-row">
                  <div className="setting">
                    <span>Aspect ratio</span>
                    <select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option><option>4:3</option><option>3:4</option></select>
                  </div>
                  <div className="setting">
                    <span>Duration</span>
                    <select value={duration} onChange={(e) => setDuration(e.target.value)}><option>5 seconds</option><option>8 seconds</option><option>10 seconds</option><option>15 seconds</option></select>
                  </div>
                  <div className="setting">
                    <span>Quality</span>
                    <select value={quality} onChange={(e) => setQuality(e.target.value)}><option>1080p</option><option>720p</option><option>4K</option></select>
                  </div>
                  <button className="advanced-button" onClick={() => setNotice("Advanced controls can be connected to the generation API settings.")}><Settings2 size={15}/> Advanced</button>
                  <button className="generate-button" onClick={generate} disabled={busy}>{busy ? <><span className="spinner"/> Preparing</> : <><Sparkles size={16}/> Generate video <span>→</span></>}</button>
                </div>
                {notice && <div className="notice"><Activity size={14}/>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={14}/></button></div>}
              </section>

              <section className="examples-section">
                <div className="section-heading">
                  <div><div className="section-kicker">A LITTLE INSPIRATION</div><h2>Ideas in motion</h2></div>
                  <button className="text-link" onClick={() => setActive("Explore")}>Explore creations <ArrowRight size={15}/></button>
                </div>
                <div className="example-grid">
                  <button className="idea-card idea-featured" onClick={() => {setMode("Text to video");setPrompt("A surreal desert landscape with enormous floating sculptures, warm sunset light, slow cinematic camera movement.");}}>
                    <div className="idea-visual visual-desert"><div className="sun"/><div className="landscape l1"/><div className="landscape l2"/><span className="visual-label">CINEMATIC WORLDS</span></div>
                    <div className="idea-info"><div><b>Worlds without limits</b><span>Dreamlike scenes, made real</span></div><ArrowRight size={16}/></div>
                  </button>
                  <button className="idea-card" onClick={() => {setMode("Text to video");setPrompt("Macro cinematic shot of a delicate flower opening in a glass greenhouse, soft morning light.");}}>
                    <div className="idea-visual visual-bloom"><div className="bloom-glow"/><div className="bloom-stem"/><div className="bloom-flower">✳</div><span className="visual-label">DETAIL IN MOTION</span></div>
                    <div className="idea-info"><div><b>Details that captivate</b><span>Make every frame count</span></div><ArrowRight size={16}/></div>
                  </button>
                  <button className="idea-card" onClick={() => {setMode("Text to video");setPrompt("A futuristic city skyline at blue hour, glowing architecture reflected on wet streets, cinematic tracking shot.");}}>
                    <div className="idea-visual visual-city"><div className="city-sun"/><div className="city-buildings"><i/><i/><i/><i/><i/></div><span className="visual-label">FUTURE VISIONS</span></div>
                    <div className="idea-info"><div><b>Imagine the future</b><span>Build a new perspective</span></div><ArrowRight size={16}/></div>
                  </button>
                </div>
              </section>

              <section className="recent-section">
                <div className="section-heading">
                  <div><div className="section-kicker">YOUR WORKSPACE</div><h2>Recent creations</h2></div>
                  <button className="text-link" onClick={() => setActive("My projects")}>View all <ArrowRight size={15}/></button>
                </div>
                <div className="project-list">
                  {projects.slice(0,3).map((project, index) => <div className="project-row" key={`${project.title}-${index}`}>
                    <div className={`project-thumb ${project.color}`}><Play size={17} fill="currentColor"/></div>
                    <div className="project-title"><b>{project.title}</b><span>{project.type} · {project.time}</span></div>
                    <span className="project-duration">{project.duration}</span>
                    <button className="icon-button" aria-label="More project actions"><MoreHorizontal size={18}/></button>
                  </div>)}
                </div>
              </section>
              <footer className="footer"><span>© 2026 Superhumanly AI</span><span>Made for ideas that move.</span><span><Command size={12}/> Creative studio</span></footer>
            </>
          ) : (
            <section className="empty-page">
              <div className="empty-icon"><Layers3 size={27}/></div>
              <div className="eyebrow"><span/> SUPERHUMANLY AI STUDIO</div>
              <h1>{active === "Overview" ? "Your creative space." : active}</h1>
              <p>{active === "My projects" ? "Your generated videos and creative experiments will live here." : active === "Explore" ? "Discover new creative directions and inspiration." : active === "Settings" ? "Manage your workspace preferences and generation settings." : "Find answers and get the most out of your creative studio."}</p>
              <button className="generate-button" onClick={() => setActive("Create")}><Sparkles size={16}/> Start creating <ArrowRight size={15}/></button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
