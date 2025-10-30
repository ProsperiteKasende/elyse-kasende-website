import React from "react";
import Achieve from "../achieve";
import Achievement from "../achievement";
import AuthorV2 from "../authorv2";
import AuthorV3 from "../authorv3";
import Booksv2 from "../booksv2";
import Chapter from "../chapter";
import ChapterCopy from "../chapter-copy";
import ChapterPreview from "../chapter-preview";
import Contact from "../contact";
import Ctav4 from "../ctav4";
import Ctav4Copy from "../ctav4Copy";
import Ctav5 from "../ctav5";
import FunFacts from "../fun-facts";
import Footer from "../global/footer";
import Header from "../global/header";
import Hero from "../hero";
import Pricing from "../pricing";
import Testimonial from "../testimonial";
import Gallery from "../gallery";
import Cta from "../cta";

const Version01 = ({header, footer}) => {
  const {menu} = footer;

  return (
    <>
      <Header header={header} />
      <Hero isBg="yes" />
      {/* <Achieve isBg="" /> */}
      <ChapterPreview isBg="" />
      {/* <Chapter isBg="yes" /> */}
      {/* <Ctav4 isBg="" /> */}
      <Ctav4Copy isBg="" />
      <AuthorV3 isBg="" />
      {/* <ChapterCopy isBg="yes" /> */}
      {/* <Pricing isBg="yes" /> */}
      {/* <Gallery isBg="" /> */}
      <Cta isBg="yes" />
      {/* <Achievement isBg="yes" /> */}
      {/* <FunFacts isBg="" /> */}
      {/* <Booksv2 isBg="yes" /> */}
      {/* <Ctav5 isBg="" /> */}
      {/* <Testimonial isBg="yes" /> */}
      {/* <Ctav4 isBg="" /> */}
      {/* <Contact isBg="" /> */}
      <Footer isBg="" menu={menu} />
    </>
  );
};

export default Version01;
