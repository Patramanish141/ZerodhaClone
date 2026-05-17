//Images are on the left
import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  firstLink,
  secondLink,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-3">
          <img src={imageURL} />
        </div>
        <div className="col-6 mt-5 p-5">
          <h2>{productName}</h2>
          <p className="mt-3 ">{productDescription}</p>
          <div>
            <a href={firstLink} style={{ textDecoration: "none" }} className="">
              {firstLink}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a
              href={secondLink}
              style={{ marginLeft: "70px", textDecoration: "none" }}
              className=""
            >
              {secondLink}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div className="mt-4">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore} style={{ marginLeft: "30px" }}>
              <img src="media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
