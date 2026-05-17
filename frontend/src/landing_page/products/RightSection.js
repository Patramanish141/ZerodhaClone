//Images are on the right
import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  firstLink,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 mt-5 p-5 d-flex flex-column justify-content-center">
          <h2 className="">{productName}</h2>
          <p className="mt-3">{productDescription}</p>
          <div>
            <a href={firstLink} style={{ textDecoration: "none" }}>
              {firstLink}
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-6 p-3">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
