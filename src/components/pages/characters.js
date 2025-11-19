import Header from "../global/header";
import Footer from "../global/footer";
import Breadcrumbs from "../breadcrumbs";
import AllEvents from "../all-events";
import AllBlogs from "../all-blogs";
import bookData from "../../data/characterpage.json";

const AllEvent = ({headerv3, footer}) => {
  const {menuv2} = footer;

  return (
    <>
      <Header header={headerv3} />
      <Breadcrumbs isBg="yes" title="Meet the Characters" />
      {/* <AllEvents isBg="" /> */}
      <AllBlogs isBg="" bookData={bookData} />
      <Footer isBg="yes" menu={menuv2} />
    </>
  );
};

export default AllEvent;
