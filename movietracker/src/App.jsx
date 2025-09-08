import { useState, useEffect } from 'react'
import './App.css'
import {nanoid} from "nanoid"

function App() {
  const [string, setString] = useState("")
  const [range, setRange] = useState("0")
  const [comment, setComment] = useState("")
  const [movies, setMovies] = useState([])
  const [Filtredmovies, setFiltredmovies] = useState([])

  const genries = {
    drama: "драма",
    comedy: "комедия",
    acion: "боевик",
    thriller: "триллер",
    fantastic: "фантастика",
    horror: "хоррор",
    documentary: "документалка",
    other: "другое"
  }
  const [selectgenre, setselectgenre] = useState(Object.entries(genries)[0][0])
  const [filtregenre, setfiltregenre] = useState(Object.entries(genries)[0][0])
    
  useEffect (() => {
    setFiltredmovies(() => {
      let prefilteredMovie = movies
      if (filtregenre !== "undefiend") {
        prefilteredMovie = prefilteredMovie.filter((el) => el.genre === filtregenre)
      } 
 
      return prefilteredMovie
    })
  }, [filtregenre, movies])

  const  handleChange = (e) => {
    setString(e.target.value)
  }

  const  handleGenre = (e) => {
    setselectgenre(e.target.value)
  }

  const  handlefiltreGenre = (e) => {
    setfiltregenre(e.target.value)
  }

  const  handleRange = (e) => {
    setRange(e.target.value)
  }

  const  handleComment = (e) => {
    setComment(e.target.value)
  }

  const handleAdd = () => {
    const movies = {
      name: string,
      id: nanoid(),
      date: new Date(),
      genre: selectgenre,
      range: range,
      comment: comment
    }
    console.log(movies);
    setMovies((val) => [movies, ...val])
  }

 const handleDelete = (id) => {
    setMovies((old) => old.filter((el) => el.id !== id))
  }

  return (
  <div className='absolutecinema' >

    <div className='input'>
      <div className="txt">
        <span>Название: </span>
        <input onChange={handleChange} value={string} type="text" className='text' />
      </div>
        <br></br>
      <div className="txt">
        <span>Жанр: </span>
        <select name="" onChange={handleGenre} value={selectgenre} className="genre">
            {Object.entries(genries).map((el) => (
              <option value={el[0]} key={el[0]}>{el[1]}</option>
            ))}
          </select>
      </div>
        <br></br>
      <div className="txt">
        <span>Оценка: </span>
        <input onChange={handleRange} value={range} min={0} max={10} type='range' />
        <span> {range} </span>
      </div>
        <br></br>
      <div className="txt">
        <span>Комментарий: </span>
        <input onChange={handleComment} value={comment} max={500} type="text" className='text'/>
      </div>
        <br></br>
      <button className='button' onClick={handleAdd}>Добавить фильм</button>
    </div>

    <div className="filtre">
      <div className="genrefilt">
        <span>Показать с жанром: </span>
            <select name="" onChange={handlefiltreGenre} value={filtregenre} className="genre_filter">
            {Object.entries(genries).map((el) => (
              <option value={el[0]} key={el[0]}>{el[1]}</option>
            ))}
          <option value={"undefiend"}>Без жанра
          </option>
          </select>
      </div>

       <div className="rangefilt">
            <span>Сортировать по: </span>
       </div>  

    </div>

    <div className="movie-list">
      {Filtredmovies.map((el) => (
        <div className="movie-list-block">
          <p>Название: <span className="movie">{el.name}</span></p>
          <p>Жанр: <span className="movie_genre">{genries[el.genre]}</span></p>
          <p>Оценка: <span className="range">{el.range}</span></p>
          <p>Дата добавления: <span className="movie_date">{el.date.toISOString()}</span></p>
          <p>Обзор: <span className="movie_comment">{el.comment}</span></p>
          <button className='button' onClick={() => handleDelete(el.id)}> удалить </button>
        </div>
        
      ))}

    </div>

  </div>
)}

export default App
