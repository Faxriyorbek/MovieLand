import React, { Component } from "react";

class Header extends Component {
  state = {
    qidiruv: [""],
  };
  Search1 = (e) => {
    this.setState({ qidiruv: e.target.value });
    console.log(this.state.qidiruv);
  };
  Search2 = (e) => {
    if (e.key === "Enter") {
      this.props.FetchApi(this.state.qidiruv);
    }
  };
  render() {
    return (
      <>
        <nav className="navbar">
          <div className="nav-wrapper container">
            <div className="search-box hide-on-med-and-down">
              <input
                type="text"
                placeholder="Search movies..."
                onChange={this.Search1}
                onKeyDown={this.Search2}
                value={this.state.qidiruv}
              />
            </div>
            <ul id="nav-mobile" className="right hide-on-med-and-down">
              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <a href="/">Movies</a>
              </li>

              <li>
                <a href="/">Series</a>
              </li>

              <li>
                <a href="/">Trending</a>
              </li>

              <li>
                <a href="/">Favorites</a>
              </li>
            </ul>
          </div>
        </nav>
      </>
    );
  }
}

export default Header;
