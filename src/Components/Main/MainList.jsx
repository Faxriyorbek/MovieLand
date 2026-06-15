import React, { Component } from "react";
import Card from "./Card";

class MainList extends Component {
  render() {
    const { info } = this.props;

    return (
      <div className="movie-grid">
        {info && info.length > 0 ? (
          info.map((item) => <Card key={item.imdbID} i={item} />)
        ) : (
          <div className="no-movies">
            <h4 className="">No Movies Found 🎬</h4>
          </div>
        )}
      </div>
    );
  }
}

export default MainList;
