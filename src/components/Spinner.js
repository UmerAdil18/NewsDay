import React, { Component } from "react";

const Spinner = () => {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 vh-100 d-flex justify-content-center align-items-center visually-show"
      style={{
        zIndex: 1050,
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0,0,0,0.3)",
      }}
    >
      <div className="text-center">
        <div
          className="spinner-border text-primary"
          style={{ width: "4rem", height: "4rem" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <div className="mt-3 fw-semibold">Loading...</div>
      </div>
    </div>
  );
};

export default Spinner;
