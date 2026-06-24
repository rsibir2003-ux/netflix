import React from "react";
import "./Home.css";
import Sidebar from "./Sidebar";
import heroBg from "./images/Stranger Things copy.jpeg";
import strangerImg from "./images/stranger things.jpeg";
import breakingBadImg from "./images/breaking bad.jpeg";
import narcosImg from "./images/narcos.jpeg";
import duneImg from "./images/dune.jpeg";
import pathanImg from "./images/pathan.jpeg";
import vikramImg from "./images/vikram .jpeg";
import johnWickImg from "./images/john wick .jpeg";
import shadowAndBoneImg from "./images/shadow and bone.jpeg";
import moneHeistImg from "./images/mone heist.jpeg";
import darkImg from "./images/DARK.jpeg";
import extractionImg from "./images/extraction.jpeg";
import RRRImg from "./images/RRR.jpeg";
import greyManImg from "./images/the grey man.jpeg";
import wednesdayImg from "./images/Wednesday.jpeg";
import nunImg from "./images/The NUN.jpeg";
import beastImg from "./images/beast.jpeg";
import avatarImg from "./images/avatar.jpeg";
import avatar1Img from "./images/avatar 1.jpeg";
import leoImg from "./images/leo.jpeg";
import masterImg from "./images/master.jpeg";
import breaking2Img from "./images/breaking bad 2.jpeg";
import breaking3Img from "./images/breaking bad 3.jpeg";
import shadow1Img from "./images/shadow and bone 1.jpeg";
import peakImg from "./images/peak blinders.jpeg";

const rows = [
  {
    title: "Popular on Netflix",
    movies: [
      { title: "Stranger Things", image: strangerImg },
      { title: "Breaking Bad", image: breakingBadImg },
      { title: "Narcos", image: narcosImg },
      { title: "Dune", image: duneImg },
      { title: "Pathaan", image: pathanImg },
    ],
  },
  {
    title: "Trending Now",
    movies: [
      { title: "Vikram", image: vikramImg },
      { title: "John Wick", image: johnWickImg },
      { title: "Shadow and Bone", image: shadowAndBoneImg },
      { title: "Money Heist", image: moneHeistImg },
      { title: "DARK", image: darkImg },
    ],
  },
  {
    title: "New Releases",
    movies: [
      { title: "Extraction", image: extractionImg },
      { title: "RRR", image: RRRImg },
      { title: "The Grey Man", image: greyManImg },
      { title: "Wednesday", image: wednesdayImg },
      { title: "The Nun", image: nunImg },
    ],
  },
  {
    title: "Because You Watched",
    movies: [
      { title: "Beast", image: beastImg },
      { title: "Avatar", image: avatarImg },
      { title: "Leo", image: leoImg },
      { title: "Master", image: masterImg },
      { title: "Peaky Blinders", image: peakImg },
    ],
  },
  {
    title: "Recommended For You",
    movies: [
      { title: "Breaking Bad 2", image: breaking2Img },
      { title: "Breaking Bad 3", image: breaking3Img },
      { title: "Shadow and Bone", image: shadow1Img },
      { title: "Stranger Things", image: strangerImg },
      { title: "Narcos", image: narcosImg },
    ],
  },
];

export default function Home({ onSignOut }) {
  return (
    <div className="home-page-layout">
      <Sidebar onSignOut={onSignOut} />

      <main className="home-main">
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h2 className="title">STRANGER THINGS</h2>
            <div className="meta">
              <span className="rating">⭐ 8.8/10</span>
              <span className="streams">📊 2B+ Streams</span>
            </div>
            <p className="desc">
              When a young boy vanishes, a small town uncovers a mystery involving
              secret experiments, terrifying supernatural forces and a strange
              little girl.
            </p>

            <div className="hero-actions">
              <button className="play">▶ Play</button>
              <button className="my-list">+ My List</button>
            </div>
          </div>
        </section>

        <section className="rows">
          {rows.map((row) => (
            <div className="row" key={row.title}>
              <h3 className="row-title">{row.title}</h3>
              <div className="thumbnails">
                {row.movies.map((movie) => (
                  <div className="thumb" key={movie.title}>
                    <img src={movie.image} alt={movie.title} />
                    <div className="thumb-title">{movie.title}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
