import { useState } from "react"
import {AiOutlineSearch} from "react-icons/ai"

const SearchBar = () => {

    const [query, setQuery] = useState("");

    const handleChange = (e) =>{
        setQuery(e.target.value);
    }

  return (
    <div className="searchbar">
        <input type="text" value={query} onChange={handleChange} placeholder="Search Here"/>
        <AiOutlineSearch/>
    </div>
  )
}

export default SearchBar