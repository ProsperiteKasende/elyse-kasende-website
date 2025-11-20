import React from "react";
import Header from "../global/header";
import Footer from "../global/footer";
import Breadcrumbs from "../breadcrumbs";
import AllBlogs from "../all-blogs";
import AuthorV2 from "../authorv2";
import Gallery from "../gallery";
import Bookcharacters from "../bookcharacters";

const SingleBookCharacters = ({headerv3, footer}) => {
  const {menuv2} = footer;

  return (
    <>
      <Header header={headerv3} />
      <Breadcrumbs isBg="yes" title="Book's Characters" />
      {/* <AllBlogs isBg="" /> */}
      {/* <AuthorV2 isBg="" /> */}
      {/* <Gallery /> */}
      <Bookcharacters />
      <Footer isBg="yes" menu={menuv2} />
    </>
  );
};

export default SingleBookCharacters;
