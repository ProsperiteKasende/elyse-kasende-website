import React from "react";
import Header from "../global/header";
import Footer from "../global/footer";
import Breadcrumbs from "../breadcrumbs";
import AllBlogs from "../all-blogs";
import AuthorV2 from "../authorv2";
import Gallery from "../gallery";
import Bookcharacters from "../bookcharacters";
import Ctav4 from "../ctav4Copy";

const SingleBookCharacters = ({headerv3, footer}) => {
  const {menuv2} = footer;

  return (
    <>
      <Header header={headerv3} />
      <Breadcrumbs isBg="yes" title="Book Title" />
      {/* <AllBlogs isBg="" /> */}
      {/* <AuthorV2 isBg="" /> */}
      {/* <Gallery /> */}
      <Bookcharacters />
      <Ctav4 />
      <Footer isBg="" menu={menuv2} />
    </>
  );
};

export default SingleBookCharacters;
