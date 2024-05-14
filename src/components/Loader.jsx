import Styles from "./Loader.module.css";
import { RotatingLines } from "react-loader-spinner";

function Loader() {
  return (
    <div className={Styles.loader}>
      <RotatingLines width="100px" height="100px" strokeWidth="3" strokeColor="#fe5d42" />
    </div>
  )
}

export default Loader