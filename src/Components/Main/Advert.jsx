import React, { Component } from "react";
import PropTypes from "prop-types";

class Advert extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <section className="flex flex-col items-center justify-center gap-10 h-180">
        <h1 className="text-4xl text-yellow-600 font-bold">Most Famous</h1>
        <div className="flex justify-around items-center gap-20 mb-10">
          <div className="movie-card flex justify-center flex-col w-70">
            <div className="movie-image">
              <img
                src="https://c8.alamy.com/comp/T0MM07/scarlett-johansson-robert-downey-jr-mark-ruffalo-don-cheadle-brie-larson-paul-rudd-josh-brolin-chris-evans-jeremy-renner-chris-hemsworth-danai-gurira-and-karen-gillan-in-avengers-endgame-2019-credit-marvel-studios-album-T0MM07.jpg"
                alt=""
              />
              <div className="movie-overlay flex justify-center text-center">
                <button className="watch-btn" onClick="">
                  ▶ Watch
                </button>
              </div>
            </div>
            <div className="movie-content">
              <span className="rating">⭐ IMDb</span>
              <h3>Avengers: Endgame</h3>
              <p>📅 2019</p>
              <p>🎬 Movie</p>
            </div>
          </div>
          {/* ===================================== */}
          <div className="movie-card flex justify-center flex-col w-70">
            <div className="movie-image">
              <img
                src="https://cdn.mos.cms.futurecdn.net/rbe3PBtDMcNCexmwx3h3W4-768-80.jpg"
                alt=""
              />
              <div className="movie-overlay flex justify-center text-center">
                <button className="watch-btn" onClick="">
                  ▶ Watch
                </button>
              </div>
            </div>
            <div className="movie-content">
              <span className="rating">⭐ IMDb</span>
              <h3>Interstellar</h3>
              <p>📅 2014</p>
              <p>🎬 Movie</p>
            </div>
          </div>
          {/* =================================== */}
          <div className="movie-card flex justify-center flex-col w-70">
            <div className="movie-image">
              <img
                src="https://m.media-amazon.com/images/M/MV5BMDVhMjk2OGUtYzYxNS00NzBjLTk5YTItYzI0ZjgzNjY1NmI0XkEyXkFqcGc@._V1_.jpg"
                alt=""
              />
              <div className="movie-overlay flex justify-center text-center">
                <button className="watch-btn" onClick="">
                  ▶ Watch
                </button>
              </div>
            </div>
            <div className="movie-content">
              <span className="rating">⭐ IMDb</span>
              <h3>Godzilla: King of monsters</h3>
              <p>📅 2019</p>
              <p>🎬 Movie</p>
            </div>
          </div>
          {/* ======================================== */}
          <div>
            <div className="movie-card flex justify-center flex-col w-70">
              <div className="movie-image">
                <img
                  src="https://m.media-amazon.com/images/M/MV5BN2YxZGRjMzYtZjE1ZC00MDI0LThjZmQtZTZmMzVmMmQ2NzBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
                  alt=""
                />
                <div className="movie-overlay flex justify-center text-center">
                  <button className="watch-btn" onClick="">
                    ▶ Watch
                  </button>
                </div>
              </div>
              <div className="movie-content">
                <span className="rating">⭐ IMDb</span>
                <h3>Doctor Strange in the Multiverse of Madness</h3>
                <p>📅 2022</p>
                <p>🎬 Movie</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

Advert.propTypes = {};

export default Advert;
