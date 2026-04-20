import React from "react";
import Navbar from "./Navbar";
import Footer from "./footer";
import "./App.css";

function App() {
  const posts = [
    {
      title: "How to Build a Blog",
      image: "https://creativethemes.com/blocksy/wp-content/uploads/2025/09/wptuts.jpg",
      category: "Tech",
      date: "April 2015",
      excerpt: "The WP Tuts website features consistent tutorial teasers and blog layouts such as “Make Your Website Footer Awesome With This Cool Trick”—these are showcased with engaging thumbnails, titles, dates, and category labels. Blocksy allows users to create visually-appealing blog and tutorial outlines with images, metadata, and stylish “Read More” CTAs, making content more scannable and compelling. "
    },
    {
      title: "Travel Guide 2026",
      image: "https://creativethemes.com/blocksy/wp-content/uploads/2025/09/plusa.jpg",
      category: "Travel",
      date: "June 2017",
      excerpt: "This travel blog features engaging visual storytelling via featured posts. The home page includes recent post highlights with large featured images and titles like “Where to sleep in Trakai – accommodation near the Castle and hotels in the city center”. With Blocksy, users can create responsive teasers with featured imagery and metadata to encourage visitors to explore the business’s blog content. "
    },
    {
      title: "Marketing Consultancy Website",
      image: "https://creativethemes.com/blocksy/wp-content/uploads/2025/09/jenders.jpg",
      category: "Marketing",
      date: "April 2026",
      excerpt: "This marketing consultancy website offers elegant content sections and lifestyle updates. The “Fresh” and “Lately” sections provide personally curated insights to market Dennis’ services. Blocksy excels in building modular content areas using Gutenberg blocks, which allows users to present business updates and personal stories in visually striking and organized displays. "
    },
    {
      title: "Hosting Business ",
      image: "https://creativethemes.com/blocksy/wp-content/uploads/2025/09/euhost1.jpg",
      category: "Tech",
      date: "April 2026",
      excerpt: "This hosting business effectively encourages visitors to interact with its blog content through engaging blog previews. The bold and colorful cards, such as “Sustainable hosting for mindful brands,” are compelling, where images and headlines pair strikingly. Blocksy enables these aesthetically pleasing post grids with featured pictures and CTAs that encourage engagement.  "
    }
  ];

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to FASIKUN BLOG</h1>
        <p>Modern blog design inspired by FASIKUN AYOMIDE PETER</p>
      </section>

      {/* BLOG GRID */}
      <div className="container">
        <div className="grid">
          {posts.map((post, index) => (
            <div className="card" key={index}>
              <img src={post.image} alt={post.title} />
              <div className="card-content">
                <span className="category">{post.category}</span>
                <h2>{post.title}</h2>
                <small>{post.date}</small>
                <p>{post.excerpt}</p>
                <button>Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;