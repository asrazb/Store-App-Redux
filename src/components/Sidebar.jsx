import { FaListUl } from "react-icons/fa";
import { createQueryObject } from "../helpers/helper";
import Styles from "./Sidebar.module.css";
import { categories } from "../constants/list";

function Sidebar({ query, setQuery }) {

    const categoryHandler = (event) => {
        const { tagName } = event.target;
        const category = event.target.innerText.toLowerCase();

        if (tagName !== "LI") return;
        setQuery((query) => (createQueryObject(query, { category })))
    };

    return (
        <div className={Styles.sidebar}>
            <div>
                <FaListUl />
                <p>Categories</p>
            </div>
            <ul onClick={categoryHandler}>
                {categories.map(item => (
                    <li key={item.id} className={item.type.toLowerCase() === query.category ? Styles.selected : null}>
                        {item.type}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Sidebar