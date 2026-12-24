import Foot from "../Footer/Foot";
import Nav from "./Nav";
import PageTitle from "../PageTitle";
import style from "./Nav.module.css";
import PropTypes from "prop-types";

const Layout = (props) => {
  return (
    <div>
      <PageTitle />
      <Nav />

      <main className={style.main}>
        {props.children}
        {/* {props} */}
      </main>

      <Foot />
    </div>
  );
};
Layout.propTypes = {
  children: PropTypes.node,
};

export default Layout;
