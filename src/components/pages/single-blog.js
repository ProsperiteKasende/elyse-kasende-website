import React from "react";

import Header from "../global/header";
import Footer from "../global/footer";
import Breadcrumbs from "../breadcrumbs";
import SingleBlogs from "../single-blogs";

const SingleBlog = ({headerv3, footer}) => {
  const {menuv2} = footer;

  return (
    <>
      <Header header={headerv3} />
      <Breadcrumbs isBg="yes" title="Book Title" />
      <SingleBlogs isBg="" />
      <Footer isBg="yes" menu={menuv2} />
    </>
  );
};

export default SingleBlog;
