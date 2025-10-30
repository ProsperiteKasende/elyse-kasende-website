import GLightbox from "glightbox";
import React, {useEffect} from "react";
import {FiPlay} from "react-icons/fi";
import {FiBookOpen} from "react-icons/fi";
import data from "../data/about.json";
import {socialLink} from "../global";
import {Link} from "react-router-dom";
import {Swiper, SwiperSlide} from "swiper/react";

const Authorv4 = ({isBg}) => {
  const {aboutv4} = data;
  useEffect(() => {
    // GLightbox({
    //   selector: ".glightbox3",
    // });
    GLightbox({
      selector: ".glightbox-book",
      touchNavigation: true,
      loop: false,
      width: "90vw",
      height: "auto",
      slideEffect: "zoom",
    });
  }, []);

  return (
    // <!-- ========== Author section start ========== -->
    <section
      id="author"
      className={`section-padding authorv2 ${isBg === "yes" ? "bg-one" : ""}`}
    >
      <div className="container">
        {/* <div className="row">
          <div className="col-xl-6 offset-xl-3 col-lg-10 offset-lg-1">
            <div className="section-title-center text-center">
              <span>{aboutv4.subtitle}</span>
              <h2 className="display-6">{aboutv4.title}</h2>
              <div className="section-divider divider-traingle"></div>
            </div>
          </div>
        </div> */}
        <div className="row gx-5">
          {/* <!-- author image area start --> */}
          <div
            className="col-lg-6 mb-4 mb-lg-0"
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {/* <div className="authorv2__image"> */}
            <div className="blog__single-post__image">
              {/* <img className="img-fluid" src={aboutv4.image} alt="Author" /> */}
              <a
                className="img-fluid glightbox-book"
                href={aboutv4.image}
                data-glightbox="description: .book-preview; descPosition: right;"
              >
                <img
                  className="img-fluid rounded shadow"
                  src={aboutv4.image}
                  alt={aboutv4.title}
                  style={{cursor: "pointer"}}
                />
              </a>
              {/* {aboutv4.videoURL === "" ? (
                ""
              ) : (
                <>
                  <a href={aboutv4.videoURL} className="glightbox3 video-btn">
                    <FiPlay />
                  </a>
                  <div className="promo-video">
                    <div className="waves-block">
                      <div className="waves wave-1"></div>
                      <div className="waves wave-2"></div>
                      <div className="waves wave-3"></div>
                    </div>
                  </div>
                </>
              )} */}
            </div>
          </div>
          {/* <!-- author image area end --> */}
          {/* <!-- author content area start --> */}
          <div
            className="col-lg-6"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <h1 className="display-4 mb-4 pt-5 text-capitalize">
              {aboutv4.title}
            </h1>
            <p>{aboutv4.description}</p>
            <p>{aboutv4.description}</p>
            <p>{aboutv4.description}</p>

            <a
              href="/all-blog"
              className="smooth button button__primary me-3 mt-4 mx-auto block"
            >
              <span>Buy Now</span>
            </a>

            {/* <div className="authorv2__content">
              <div className="authorv2__list">
                <div className="row">
                  {aboutv4.userinfo?.map((data, i) => (
                    <div key={i} className="col-6 mb-3">
                      <h4>{data.title}</h4>
                      <p className="mb-0">{data.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div> */}
          </div>
          {/* <!-- author content area end --> */}
        </div>

        {/* Hidden GLightbox content */}
        <div className="glightbox-desc book-preview" style={{display: "none"}}>
          <div className="row">
            {/* <div className="col-md-5 text-center mb-4 mb-md-0">
              <img
                src={aboutv4.image}
                alt={aboutv4.title}
                className="img-fluid rounded shadow"
              />
            </div> */}
            {/* <div className="col-md-7"> */}
            <div className="">
              <h3 className="mb-3">{aboutv4.subtitle || "Chapter 1"}</h3>
              <p className="first-letter">{aboutv4.subtitle}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
              <p>{aboutv4.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    // <!-- ========== Author section end ========== -->
  );
};

export default Authorv4;
