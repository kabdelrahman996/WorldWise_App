import styles from "./AppLayout.module.css";
import AppNav from "../components/AppNav";
import PagNav from "../components/PageNav";
import Sidebare from "../components/Sidebare";
import Map from "../components/Map";
import User from "../components/User";

function AppLayout() {
  return (
    <div className={styles.app}>
      <Sidebare />
      <Map />
      <User />
    </div>
  );
}

export default AppLayout;
