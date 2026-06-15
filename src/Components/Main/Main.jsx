import React, { Component } from "react";
import MainList from "./MainList";
import Header from "../Header/Header";
import Advert from "./Advert";

class Main extends Component {
  constructor(props) {
    super(props);

    this.state = {
      malumot: [],
      loading: true,
    };
  }

  componentDidMount() {
    fetch("https://www.omdbapi.com/?apikey=398e575a&s=")
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          malumot: data.Search || [],
          loading: false,
        });
      });
  }

  FetchApi = (search) => {
    fetch(`https://www.omdbapi.com/?apikey=398e575a&s=${search}`)
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          malumot: data.Search || [],
          loading: false,
        });
      });
  };

  render() {
    const { malumot, loading } = this.state;

    return (
      <div className="app">
        <Header FetchApi={this.FetchApi} />

        <main className="container">
          <section className="hero-section">
            <h1 className="hero-title">🎬 MovieLand</h1>

            <p className="hero-text">
              Your home for movies, series, and cartoons.
            </p>
          </section>

          {loading ? (
            <div className="center">
              <h4>Loading Movies...</h4>
            </div>
          ) : (
            <MainList info={malumot} />
          )}
        </main>
        <Advert />
      </div>
    );
  }
}

export default Main;
