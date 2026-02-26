import React from "react";

const NewsItem = (props) => {
  let { title, description, imageUrl, newsUrl, date, author, source } = props;

  return (
    <div className="card my-3">
      <span
        className="position-absolute top-0 translate-middle badge rounded-pill bg-danger"
        style={{ zIndex: 1, left: "90%" }}
      >
        {source}
        <span className="visually-hidden">unread messages</span>
      </span>
      <img
        src={
          !imageUrl
            ? "https://images.ft.com/v3/image/raw/https%3A%2F%2Fd1e00ek4ebabms.cloudfront.net%2Fproduction%2F46f3dbba-3182-41de-85a1-26fae2884a39.jpg?source=next-barrier-page"
            : imageUrl
        }
        className="card-img-top"
        alt="..."
      />
      <div className="d-flex justify-content-between px-3 mt-3">
        <p className="author">{author}</p>
        <p className="date">{new Date(date).toDateString()}</p>
      </div>
      <div className="card-body">
        <h5 className="card-title">{title}...</h5>
        <p className="card-text">{description}...</p>
        <a href={newsUrl} className="btn btn-sm btn-dark">
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
