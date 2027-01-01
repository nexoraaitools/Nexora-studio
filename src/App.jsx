
import React from "react";
import {
  Sparkles,
  Menu,
  ArrowRight,
  WandSparkles,
  Image,
  Mic,
  Video,
  FileText,
  Search,
  Palette,
  Youtube,
  Zap,
  Layers,
  ChevronRight,
  Play
} from "lucide-react";

const tools = [
  {
    name: "AI Script Writer",
    description: "Create engaging YouTube scripts in seconds.",
    icon: FileText,
    color: "#6655ed",
    category: "Writing"
  },
  {
    name: "Script to Prompts",
    description: "Turn your script into cinematic prompts.",
    icon: WandSparkles,
    color: "#e58b42",
    category: "Writing"
  },
  {
    name: "AI Image Generator",
    description: "Generate stunning visuals from ideas.",
    icon: Image,
    color: "#239c91",
    category: "Images"
  },
  {
    name: "AI Voice Generator",
    description: "Transform your scripts into narration.",
    icon: Mic,
    color: "#e45d85",
    category: "Audio"
  },
  {
    name: "Thumbnail Maker",
    description: "Design attractive YouTube thumbnails.",
    icon: Palette,
    color: "#db913c",
    category: "Design"
  },
  {
    name: "Video Scene Planner",
    description: "Organize your video scene by scene.",
    icon: Video,
    color: "#4289d9",
    category: "Video"
  }
];

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">N</span>
          <span>Nexora <b>Studio</b></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#tools">AI Tools</a>
          <a href="#features">Features</a>
        </nav>

        <div className="nav-actions">
          <button className="login-btn">Sign In</button>
          <button className="primary-btn small-btn">
            Get Started <ArrowRight size={16} />
          </button>
        </div>

        <button className="mobile-menu" aria-label="Menu">
          <Menu size={25} />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={16} />
              Your AI Content Creation Studio
            </div>

            <h1>
              Create Smarter.
              <br />
              <span>Grow Faster.</span>
            </h1>

            <p>
              Everything you need to create amazing YouTube
              content, powered by intelligent AI tools.
              From scripts to thumbnails, create it all in one place.
            </p>

            <div className="hero-buttons">
              <a href="#tools" className="primary-btn">
                Explore AI Tools <ArrowRight size={18} />
              </a>
              <a href="#features" className="secondary-btn">
                <Play size={17} /> Discover More
              </a>
            </div>

            <div className="hero-note">
              <Sparkles size={16} />
              Create your next masterpiece with AI.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="dashboard-preview">
              <div className="preview-top">
                <span className="preview-dot"></span>
                <span className="preview-dot"></span>
                <span className="preview-dot"></span>
                <span>Creator Dashboard</span>
              </div>

              <div className="preview-heading">
                <div>
                  <small>WELCOME TO NEXORA</small>
                  <h3>Your Creative Space</h3>
                </div>
                <div className="preview-sparkle">
                  <Sparkles size={24} />
                </div>
              </div>

              <div className="preview-grid">
                <div className="preview-card purple">
                  <FileText size={24} />
                  <b>Scripts</b>
                  <small>AI Writing</small>
                </div>
                <div className="preview-card blue">
                  <Image size={24} />
                  <b>Images</b>
                  <small>AI Visuals</small>
                </div>
                <div className="preview-card orange">
                  <Mic size={24} />
                  <b>Voice</b>
                  <small>AI Audio</small>
                </div>
                <div className="preview-card green">
                  <Palette size={24} />
                  <b>Design</b>
                  <small>Thumbnails</small>
                </div>
              </div>

              <div className="preview-bottom">
                <Zap size={18} />
                Your ideas. Powered by AI.
              </div>
            </div>

            <div className="floating-card float-one">
              <Sparkles size={20} />
              <span>AI Powered</span>
            </div>

            <div className="floating-card float-two">
              <Youtube size={21} />
              <span>Creator Studio</span>
            </div>
          </div>
        </section>

        <section className="stats" id="features">
          <div>
            <Zap size={24} />
            <span><b>Powerful AI</b><small>Smart creation tools</small></span>
          </div>
          <div>
            <Layers size={24} />
            <span><b>All in One</b><small>Everything together</small></span>
          </div>
          <div>
            <Sparkles size={24} />
            <span><b>Easy to Use</b><small>Simple workflow</small></span>
          </div>
        </section>

        <section className="tools-section" id="tools">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <Sparkles size={15} /> OUR AI TOOLKIT
              </div>
              <h2>Everything you need to <span>create.</span></h2>
              <p>Powerful creative tools, all in one workspace.</p>
            </div>

            <a href="#tools" className="view-all">
              Explore tools <ArrowRight size={17} />
            </a>
          </div>

          <div className="tool-grid">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <article className="tool-card" key={tool.name}>
                  <div
                    className="tool-icon"
                    style={{ color: tool.color }}
                  >
                    <Icon size={25} />
                  </div>
                  <span className="tool-category">{tool.category}</span>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                  <button className="tool-link">
                    Open Tool <ChevronRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bottom-cta">
          <div className="cta-icon">
            <Sparkles size={28} />
          </div>
          <h2>Your next great video starts here.</h2>
          <p>Bring your ideas to life with Nexora Studio.</p>
          <a href="#tools" className="primary-btn">
            Start Creating <ArrowRight size={18} />
          </a>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand">
          <span className="brand-icon">N</span>
          <span>Nexora <b>Studio</b></span>
        </a>
        <p>© 2027 Nexora Studio. Create Smarter. Grow Faster.</p>
      </footer>
    </div>
  );
}

export default App;
