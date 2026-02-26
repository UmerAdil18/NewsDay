import React, { Component, useEffect, useEffectEvent, useState } from "react";
import NewsItem from "./NewsItem";
import InfiniteScroll from "react-infinite-scroll-component";
import { Loader } from "./Loaderr";
import LoadingBar from "react-top-loading-bar";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [progress, setProgress] = useState(0);
  const [increase, setIncrease] = useState(0);
  const [height, setHeight] = useState(0);

  const updateNews = async () => {
    setProgress(20);
    let url = `https:newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=${page + 1}`;
    let data = await fetch(url);
    setProgress(40);
    let ParseData = await data.json();
    setProgress(60);
    setPage(page + 1);
    setArticles(ParseData.articles);
    setTotalResults(ParseData.totalResults);
    setLoading(true);
    setProgress(100);
    setTimeout(() => {
      setLoading(false);
      setProgress(0);
    }, 1000);
  };

  useEffect(() => {
    document.title = `NewsDay -  ${props.category} News`;
    updateNews();
  }, []);

  const fetchMoreData = async () => {
    setProgress(20);
    let url = `https:newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&pageSize=${props.pageSize}&page=${page + 1}`;
    let data = await fetch(url);
    setProgress(50);
    let ParseData = await data.json();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setProgress(80);
    setArticles(articles.concat(ParseData.articles));
    setTotalResults(ParseData.totalResults);
    setLoading(true);
    setProgress(100);
    setTimeout(() => {
      setLoading(false);
      setPage(page + 1);
      setProgress(0);
    }, 1000);
  };

  return (
    <>
      <LoadingBar color="#f11946" progress={progress} height={height} />
      <div
        className="container"
        style={{
          marginTop: "75px",
          paddingBottom: "50px",
          paddingRight: "40px",
        }}
      >
        <h2>NewsDay - Top Head Lines</h2>

        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults ? true : false}
          loader={
            (articles.length !== totalResults) == true ? <Loader /> : "done"
          }
        >
          <div className="container">
            <div className="row" style={{ width: "100%" }}>
              {articles.map((element, index) => {
                return (
                  <div className="col-md-4" key={`${element.url}-${index}`}>
                    <NewsItem
                      title={element.title ? element.title.slice(0, 30) : ""}
                      description={
                        element.description
                          ? element.description.slice(0, 65)
                          : ""
                      }
                      imageUrl={element.urlToImage}
                      newsUrl={element.url}
                      date={
                        element.publishedAt ? element.publishedAt : "2026/02/16"
                      }
                      author={
                        element.author
                          ? element.author.slice(0, 15)
                          : "Robert S."
                      }
                      source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </InfiniteScroll>
      </div>
    </>
  );
};

export default News;
