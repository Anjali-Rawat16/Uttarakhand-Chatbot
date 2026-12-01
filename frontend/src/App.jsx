
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Mountain,
  Home,
  MapPin,
  MessageCircle,
  Info,
  Send,
  Menu,
  X,
  Compass,
  Heart
} from "lucide-react";
import "./style.css";

const welcomeMessage =
  "Namaste! Welcome to Uttarakhand Tourist Guide. Ask me about tourist places, temples, food, festivals and travel tips. You can chat in English or Hindi! 🙏";

const places = [
  {
    name: "Kedarnath",
    location: "Rudraprayag",
    category: "Religious",
    description:
      "A famous pilgrimage destination in the Garhwal Himalayas, home to the sacred Kedarnath Temple.",
    emoji: "🛕",
    season: "May to June, September to October"
  },
  {
    name: "Badrinath",
    location: "Chamoli",
    category: "Religious",
    description:
      "A beautiful Himalayan pilgrimage town famous for the Badrinath Temple.",
    emoji: "🙏",
    season: "May to June, September to October"
  },
  {
    name: "Nainital",
    location: "Nainital",
    category: "Hill Station",
    description:
      "A charming hill station famous for Naini Lake, boating and scenic mountain views.",
    emoji: "🏞️",
    season: "March to June"
  },
  {
    name: "Mussoorie",
    location: "Dehradun",
    category: "Hill Station",
    description:
      "Known as the Queen of Hills, famous for Kempty Falls and beautiful mountain scenery.",
    emoji: "⛰️",
    season: "March to June"
  },
  {
    name: "Rishikesh",
    location: "Dehradun",
    category: "Adventure",
    description:
      "A spiritual and adventure destination famous for yoga, the Ganga River and rafting.",
    emoji: "🌊",
    season: "September to November"
  },
  {
    name: "Valley of Flowers",
    location: "Chamoli",
    category: "Nature",
    description:
      "A beautiful Himalayan valley known for its colourful alpine flowers and natural beauty.",
    emoji: "🌸",
    season: "July to September"
  }
];

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: welcomeMessage
    }
  ]);

  // Auto-scroll chat
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const chat = chatMessagesRef.current;

    if (chat) {
      chat.scrollTo({
        top: chat.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, loading]);

  const navigation = [
    { id: "home", label: "Home", icon: Home },
    { id: "places", label: "Tourist Places", icon: MapPin },
    { id: "chatbot", label: "Chatbot", icon: MessageCircle },
    { id: "about", label: "About", icon: Info }
  ];

  const changePage = (newPage) => {
    setPage(newPage);
    setMobileMenu(false);
    window.scrollTo(0, 0);
  };

  // Clear chat
  const clearChat = () => {
    if (loading) return;

    setMessages([
      {
        sender: "bot",
        text: welcomeMessage
      }
    ]);

    setMessage("");
  };

  // Send chatbot message
  const sendMessage = async (customMessage) => {
    const userMessage = (customMessage || message).trim();

    if (!userMessage || loading) return;

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const result = await axios.post(
        "http://localhost:5000/api/chat",
        { message: userMessage }
      );

      setMessages((previous) => [
        ...previous,
        {
          sender: "bot",
          text: result.data.response,
          intent: result.data.predictedIntent
        }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          sender: "bot",
          text: "Sorry! I cannot connect to the chatbot server right now. Please make sure the Node.js backend and Python ML service are running."
        }
      ]);

      console.error("Chatbot error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Home page
  const renderHome = () => (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            🌿 Explore the Land of Gods
          </span>

          <h1>
            Discover the Beauty of
            <span> Uttarakhand</span>
          </h1>

          <p>
            Explore beautiful mountains, peaceful temples, amazing lakes
            and unforgettable adventures with your personal tourist guide.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => changePage("places")}
            >
              Explore Destinations <Compass size={18} />
            </button>

            <button
              className="secondary-btn"
              onClick={() => changePage("chatbot")}
            >
              Chat with Guide <MessageCircle size={18} />
            </button>
          </div>
        </div>

        <div className="hero-decoration">
          <span>🏔️</span>
          <span>🌲</span>
          <span>🏞️</span>
        </div>
      </section>

      <section className="features section">
        <div className="section-heading">
          <span>WHY EXPLORE WITH US?</span>
          <h2>Your Journey Starts Here</h2>
          <p>Everything you need to explore Uttarakhand.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <MapPin size={32} />
            <h3>Beautiful Destinations</h3>
            <p>Discover popular tourist places across Uttarakhand.</p>
          </div>

          <div className="feature-card">
            <MessageCircle size={32} />
            <h3>Smart Tourist Chatbot</h3>
            <p>Ask questions and get helpful tourism information.</p>
          </div>

          <div className="feature-card">
            <Heart size={32} />
            <h3>Local Culture</h3>
            <p>Learn about local food, traditions and festivals.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to Explore Uttarakhand?</h2>
        <p>Let our tourist chatbot help you plan your journey.</p>

        <button
          className="primary-btn"
          onClick={() => changePage("chatbot")}
        >
          Start Chatting <MessageCircle size={18} />
        </button>
      </section>
    </>
  );

  // Tourist places page
  const renderPlaces = () => (
    <section className="section page-section">
      <div className="section-heading">
        <span>EXPLORE UTTARAKHAND</span>
        <h2>Popular Tourist Destinations</h2>
        <p>Discover some of the most beautiful places in Devbhoomi.</p>
      </div>

      <div className="places-grid">
        {places.map((place) => (
          <div className="place-card" key={place.name}>
            <div
              className={`place-image ${place.name.toLowerCase().replaceAll(" ", "-")}`}
            >
              <span>{place.emoji}</span>
              <small>{place.category}</small>
            </div>

            <div className="place-details">
              <h3>{place.name}</h3>

              <p className="place-location">
                <MapPin size={15} /> {place.location}
              </p>

              <p>{place.description}</p>

              <div className="best-time">
                <strong>Best time:</strong> {place.season}
              </div>

              <button
                className="text-btn"
                onClick={() => {
                  changePage("chatbot");
                  sendMessage(`Tell me about ${place.name}`);
                }}
              >
                Ask chatbot <MessageCircle size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  // Chatbot page
  const renderChatbot = () => (
    <section className="chat-page section">
      <div className="section-heading">
        <span>YOUR TRAVEL ASSISTANT</span>
        <h2>Uttarakhand Tourist Chatbot</h2>
        <p>Ask me anything about Uttarakhand in English or Hindi.</p>
      </div>

      <div className="chat-container">

        {/* Chat header and clear button */}
        <div className="chat-header">
          <div className="chat-avatar">🏔️</div>

          <div>
            <h3>Tourist Guide Assistant</h3>
            <p>
              <span className="online-dot"></span> Online Assistant
            </p>
          </div>

          <button
            className="clear-chat-btn"
            onClick={clearChat}
            disabled={loading}
            title="Clear conversation"
          >
            Clear Chat
          </button>
        </div>

        {/* Chat messages */}
        <div className="chat-messages" ref={chatMessagesRef}>
          {messages.map((item, index) => (
            <div
              key={index}
              className={`message-row ${item.sender}`}
            >
              <div className="message-bubble">
                {item.text}

                {item.intent && (
                  <small className="intent-label">
                    Intent: {item.intent}
                  </small>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row bot">
              <div className="message-bubble typing">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Suggested questions */}
        <div className="suggestions">
          <button
            onClick={() => sendMessage("Tell me about Kedarnath")}
          >
            Kedarnath
          </button>

          <button
            onClick={() => sendMessage("Famous food of Uttarakhand")}
          >
            Local Food
          </button>

          <button
            onClick={() => sendMessage("उत्तराखंड के प्रसिद्ध मंदिर बताइए")}
          >
            हिंदी में पूछें
          </button>
        </div>

        {/* Chat input */}
        <form
          className="chat-input-area"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <input
            type="text"
            placeholder="Type your question here..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
          >
            <Send size={20} />
          </button>
        </form>

        <p className="chat-note">
          This chatbot provides tourism information in English and Hindi.
        </p>
      </div>
    </section>
  );

  // About page
  const renderAbout = () => (
    <section className="section page-section">
      <div className="section-heading">
        <span>ABOUT THE PROJECT</span>
        <h2>Multilingual Uttarakhand Tourist Chatbot</h2>
        <p>A student project to make tourism information easier to access.</p>
      </div>

      <div className="about-content">
        <div className="about-icon">🏔️</div>

        <div>
          <h3>Our Project</h3>

          <p>
            The Uttarakhand Tourist Chatbot is a multilingual tourism
            information system designed to help visitors learn about
            popular destinations, temples, trekking places, local food,
            festivals and travel tips.
          </p>

          <p>
            Users can interact with the chatbot in English and Hindi.
            A machine learning model predicts the intent of a user's
            message and the backend prepares a relevant response.
          </p>
        </div>
      </div>

      <div className="technology-section">
        <h3>Technologies Used</h3>

        <div className="technology-grid">
          <div><strong>React.js</strong><span>Frontend</span></div>
          <div><strong>Node.js</strong><span>Backend</span></div>
          <div><strong>Express.js</strong><span>API</span></div>
          <div><strong>MongoDB</strong><span>Database</span></div>
          <div><strong>Python</strong><span>ML Service</span></div>
          <div><strong>Scikit-learn</strong><span>Machine Learning</span></div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="app">
      <header className="navbar">
        <div
          className="brand"
          onClick={() => changePage("home")}
        >
          <div className="brand-icon">
            <Mountain size={27} />
          </div>

          <div>
            <h2>Uttarakhand</h2>
            <span>TOURIST GUIDE</span>
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={page === item.id ? "nav-link active" : "nav-link"}
                onClick={() => changePage(item.id)}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main>
        {page === "home" && renderHome()}
        {page === "places" && renderPlaces()}
        {page === "chatbot" && renderChatbot()}
        {page === "about" && renderAbout()}
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Mountain size={25} />
          <strong>Uttarakhand Tourist Guide</strong>
        </div>

        <p>Explore • Experience • Enjoy Uttarakhand</p>

        <p className="copyright">
          © 2026 Uttarakhand Tourist Chatbot | Student Mini Project
        </p>
      </footer>
    </div>
  );
}

export default App;
