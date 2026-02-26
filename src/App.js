import "./App.css";
import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import News from "./components/News";
import SeperateNews from "./components/SeperateNews";
import Sidebar from "./components/Sidebar";
import About from "./components/About";

const App = () => {
  let pageSize = "9";
  let country = "us";
  let apiKey = process.env.REACT_APP_NEWS_API;

  return (
    <>
      <Router>
        <Navbar fixed />
        <div className="layout d-flex justify-content-between">
          <div className="sidebar" style={{ width: "20%" }}>
            <Sidebar heading="Categories" />
          </div>

          <div className="sections" style={{ width: "80%" }}>
            <Routes>
              <Route
                exact
                path="/"
                element={
                  <News
                    key="general"
                    pageSize="9"
                    category="general"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/sports"
                element={
                  <News
                    key="sports"
                    pageSize="9"
                    category="Sports"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/entertainment"
                element={
                  <News
                    key="entertainment"
                    category="Entertainment"
                    pageSize="9"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/health"
                element={
                  <News
                    key="health"
                    category="Health"
                    pageSize="9"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/business"
                element={
                  <News
                    key="business"
                    category="Business"
                    pageSize="9"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/science"
                element={
                  <News
                    key="science"
                    category="Science"
                    pageSize="9"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route
                exact
                path="/technology"
                element={
                  <News
                    key="technology"
                    category="Technology"
                    pageSize="9"
                    country={country}
                    apiKey={apiKey}
                  />
                }
              />
              <Route exact path="/about" element={<About />} />
              <Route path="SeperateNews" element={<SeperateNews />} />
            </Routes>
          </div>
        </div>
      </Router>
    </>
  );
};

export default App;

// MY_API = '${apiKey}'
// MY_API = '${apiKey}'
// MY_API = https://newsapi.org/v2/top-headlines?country=${country}&category=business&apiKey=${apiKey}
