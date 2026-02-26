import React, { Component } from "react";

export class Loader extends Component {
  render() {
    return (
      <div className="m-3 d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
}

export default Loader;
