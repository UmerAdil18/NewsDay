import React from "react";

function SeperateNews() {
  return (
    <div>
      h
      <div className="container">
        <div className="container d-flex justify-content-between">
          <div className="leftSide text-start" style={{ width: "45%" }}>
            <div className="leftTop">this is left top</div>
            <div className="leftBottom"> this is left bottom</div>
          </div>
          <div className="rightSide text-start" style={{ width: "45%" }}>
            this is right side
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeperateNews;
