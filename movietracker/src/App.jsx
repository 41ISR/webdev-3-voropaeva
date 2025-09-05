import { useState } from 'react'
import './App.css'
import {nanoid} from "nanoid"

function App() {
  const [string, setString] = useState("")
  const [range, setRange] = useState("0")
  const [comment, setComment] = useState("")
  const [movies, setMovies] = useState([])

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
  const [genre, setGenre] = useState(Object.entries(genries)[0][0])
    
  const  handleChange = (e) => {
    setString(e.target.value)
  }

  const  handleGenre = (e) => {
    setGenre(e.target.value)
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
      ready: false,
      genre: genre,
      range: range,
      comment: comment
    }
    console.log(movies);
    setMovies((val) => [movies, ...val])
  }

  return (
  <div className='absolutecinema' >

    <div className='input'>
      <span>Название: </span>
       <input onChange={handleChange} value={string} type="text" />
        <br></br>
      <span>Жанр: </span>
        <select name="" onChange={handleGenre} className="genre">
            {Object.entries(genries).map((el) => (
              <option value={el[0]} key={el[0]}>{el[1]}</option>
            ))}
          </select>
          <br></br>
          <span>Оценка: </span>
        <input onChange={handleRange} value={range} min={0} max={10} type='range' />
        <span> {range} </span>
        <br></br>
        <span>Комментарий: </span>
        <input onChange={handleComment} value={comment} max={500} type="text" />
        <br></br>
      <button onClick={handleAdd}>Добавить фильм</button>
    </div>

    <div className="filtre">

    </div>

    <div className="movie-list">
      {movies.map((el) => (
        <div className="movie-list-block">
          <p><span className="movie">{el.name}</span></p>
          <p><span className="movie_genre">{genries[el.genre]}</span></p>
          <p><span className="range">{el.range}</span></p>
          <p><span className="movie_date">{el.date.toISOString()}</span></p>
          <p><span className="movie_comment">{el.comment}</span></p>
        </div>
        
      ))}

    </div>

  </div>
)}

export default App
