import React from "react";

import Header from "../global/header";
import Footer from "../global/footer";
import Breadcrumbs from "../breadcrumbs";
import SingleBlogs from "../single-blogs";
import Authorv4 from "../authorv4.js";

const SingleBlog = ({headerv3, footer}) => {
  const {menuv2} = footer;

  return (
    <>
      <Header header={headerv3} />
      <Breadcrumbs isBg="yes" title="Book Title" />
      {/* <SingleBlogs isBg="" /> */}
      <Authorv4 isBg="" />
      <Footer isBg="yes" menu={menuv2} />
    </>
  );
};

export default SingleBlog;
