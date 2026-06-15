import React, { Component } from "react";
// import App from "../../App.css";
class Card extends Component {
  handleWatch = () => {
    const { Title, Year } = this.props.i;
    const query = encodeURIComponent(`${Title} ${Year} full movie`);
    window.open(
      `https://www.youtube.com/results?search_query=${query}`,
      "_blank",
    );
  };

  render() {
    const { Poster, Title, Type, Year } = this.props.i;

    return (
      <div className="movie-card flex justify-center flex-col">
        <div className="movie-image">
          <img
            src={
              Poster !== "N/A"
                ? Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={Title}
          />

          <div className="movie-overlay flex justify-center text-center">
            <button className="watch-btn" onClick={this.handleWatch}>
              ▶ Watch
            </button>
          </div>
        </div>

        <div className="movie-content">
          <span className="rating">⭐ IMDb</span>

          <h3>{Title}</h3>

          <p>📅 {Year}</p>

          <p>🎬 {Type}</p>
        </div>
      </div>
    );
  }
}

export default Card;
