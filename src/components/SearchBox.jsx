import { ImSearch } from "react-icons/im";
import { createQueryObject } from "../helpers/helper";
import Styles from "./SearchBox.module.css";

function SearchBox({ search, setSearch, setQuery }) {

    const searchHandler = () => {
        setQuery((query) => (createQueryObject(query, { search })))
    };

    return (
        <div className={Styles.search}>
            <input value={search} onChange={e => setSearch(e.target.value.toLowerCase().trim())} type='text' placeholder='Search...' />
            <button onClick={searchHandler}>
                <ImSearch />
            </button>
        </div>)
}

export default SearchBox