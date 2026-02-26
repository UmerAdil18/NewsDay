import React, { Component } from "react";

const About = () => {
  return (
    <div
      className="container"
      style={{
        marginTop: "75px",
        paddingBottom: "50px",
        paddingRight: "40px",
      }}
    >
      <h2>About NewsDay</h2>
      <div className="sections border border-dark p-5 rounded">
        <div className="headingOne">
          <h4 className="heading">Stay Ahead in the World of Business</h4>
          <p className="paragraph">
            Get the latest updates on markets, startups, global economy, and
            corporate trends. NewsDay delivers accurate, fast, and insightful
            business coverage to keep you informed and ahead.
          </p>
        </div>

        <div className="headingOne">
          <h4 className="heading">Market Updates</h4>
          <p className="paragraph">
            Stay updated with daily stock market trends, price movements, and
            financial insights from major global exchanges. We break down
            complex financial data into simple, easy-to-understand insights for
            everyone.
          </p>
        </div>

        <div className="headingOne">
          <h4 className="heading">Corporate & Industry News</h4>
          <p className="paragraph">
            Discover the latest developments from leading global companies. From
            mergers and acquisitions to leadership changes and innovation
            updates, NewsDay covers everything happening in the corporate world.
          </p>
        </div>

        <div className="headingOne">
          <h4 className="heading">Global Economy</h4>
          <p className="paragraph">
            Stay informed about inflation, interest rates, international trade,
            government policies, and cryptocurrency trends. Understand how
            global economic shifts impact businesses and everyday consumers.
          </p>
        </div>

        <div className="headingOne">
          <h4 className="heading">Startups & Entrepreneurship</h4>
          <p className="paragraph">
            Follow inspiring startup stories, funding rounds, and emerging
            business ideas. NewsDay highlights innovation, small business
            growth, and the entrepreneurs shaping the future.
          </p>
        </div>

        <div className="headingOne">
          <h4 className="heading">Why Choose NewsDay for Business News?</h4>
          <p className="paragraph">
            NewsDay offers fast and reliable updates with clear and simple
            reporting. We provide global and local coverage along with
            data-driven insights to help you stay informed and ahead in
            business.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
