import React from 'react'

type Props = {
    searchQuery:string;
    setSearchQuery:(value:string) => void;
    onSearch:(query:string) => void;
}

function SearchBar({searchQuery,setSearchQuery,onSearch}:Props) {

    function handelKeyPress(e:React.KeyboardEvent) {
        if(e.key === "Enter") {
            onSearch(searchQuery);
        }
    }
  return (
    <div className="search-bar">
      <input
      type='text'
      placeholder='Search For a Movie'
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      onKeyDown={handelKeyPress}
      ></input>
      <button onClick={()=> onSearch(searchQuery)}>Search</button>
    </div>
  );
}

export default SearchBar
