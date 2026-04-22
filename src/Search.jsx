import React, { useEffect, useState } from 'react'

function Search() {
    const [movies ,setMovies] = useState([]);
    const [search , setSearch] = useState("")

    let  APIURL  = 
     "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=ae7e774f0ec05af811cd8bf2a6b92a7c&page=1"  ; 
     const  IMGPATH  =  "https://image.tmdb.org/t/p/w1280" ; 
    //  const  SEARCHAPI  = 
    //  "https://api.themoviedb.org/3/search/movie?&api_key=ae7e774f0ec05af811cd8bf2a6b92a7c&query=";


    async function getMovies() {
        if(search !== "") {
            APIURL=`https://api.themoviedb.org/3/search/movie?&api_key=ae7e774f0ec05af811cd8bf2a6b92a7c&query=${search}`
        }
        const response = await fetch(APIURL)
        const data = await response.json();
        const results= data.results;
        setMovies(results);
    }    
      
useEffect(() => {
    getMovies()
}, [search]);

  return (
    <div>
        
        <div className="app-container">
      {/* Header Section */}
      <header className="navbar">
        <h1 className="logo">CineScope</h1>
        <div className="search-box">
          <input value={search} onChange={(e)=>setSearch(e.target.value)}  type="text" placeholder="Search for movies..." />
          <button type="button" onClick={getMovies}>Search</button>
        </div>
      </header>

      <main className="content">
        <div className="results-grid">
          

          {movies.map((data,index)=>(
    <div key={data.id} className="movie-card">
            <div className="poster-placeholder">
              <img src={data.poster_path ? IMGPATH + data.poster_path :"https://via.placeholder.com/300x450?text=No+Image" } alt="" />
            </div>
            <div className="movie-info">
              <h3>{data.title}</h3>
              <p>{data.overview}</p>
            </div>
          </div>
          ))}

        </div>
      </main>
    </div>
    </div>
  )
}

export default Search