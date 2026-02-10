import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
// Pages
function Home() {
return (
<div className="page">
<h2>Home Page</h2>
<p>Welcome to our simple web app using React Router!</p>
</div>
);
}

function About() {
return (
<div className="page">
<h2>About Page</h2>
<p>This app demonstrates client-side routing with React.</p>
</div>
);
}

function Contact() {
return (
<div className="page">
<h2>Contact Page</h2>
<p>Email us at example@webapp.com</p>
</div>
);
}

// Main App
function App() {
return (
<BrowserRouter>
<div className="app">
<header>
<h1>My Web App</h1>
<nav>
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>
</nav>
</header>

<main>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>

<footer>
<p>&copy; 2026 My Web App. All rights reserved(❁´◡`❁).</p>
</footer>
</div>
</BrowserRouter>
);
}

export default App;