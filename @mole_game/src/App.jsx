import {  useEffect, useState } from "react"


const Mole = "🐹"
const App = () => {
  const [molepostion , setmolepostion] = useState(4)
  const [isplaying , setisplaying] = useState(false)
  const [timer , setimer]= useState(30);
  const [score , setscore]= useState(0);
  const [scorehistory , setscorehistory] = useState([])

  function randomhole(previos){
     let next;
  do {
    next = Math.floor(Math.random() * 9);
  } while (next === previos);
  return next;
      
  }

  useEffect(()=>{
    if(!isplaying)return;

    const clockmole = setInterval(() => {
      setmolepostion((previos)=>randomhole(previos))
    }, 1200);

    return()=>clearInterval(clockmole)
  },[isplaying])

  useEffect(()=>{
    if(!isplaying)return;

    const clocktimer = setInterval(() => {
      setimer((t)=>t-1)
    }, 1000);
    return()=>clearInterval(clocktimer)
},[isplaying])

useEffect(()=>{
  if(isplaying && timer === 0){
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setmolepostion(null)
    setisplaying(false)
    setscorehistory((oldscore)=>[...oldscore, score])
  }
},[isplaying, timer, score])

function whack(i){
  if(!isplaying || i !== molepostion) return;

  setscore(score + 1)
  setmolepostion(null)
}


  function startgame(){
    setscore(0);
    setisplaying(true)
    setimer(30)
  }

  const isfinished = !isplaying && timer === 0;
  return (
      <div id="mole_box">
          <h1 id="game-name">mole finder game </h1>
        
          <div id="score-boared">
                <h2 id="timer">Timer : {timer}</h2>
                <h2 id="score">score : {score}</h2>

                <h2 id="result_score">
                  {isfinished && <h2>Time's up! Your score: {score}</h2>}
                </h2>
          </div>

          {Array.from({length:9}).map((_ ,i)=>{
              return(
                  <button
                  id="button"
                        key={i}
                            onClick={() => whack(i)}
                            style={{
                                width: 90,
                                height: 90,
                                fontSize: 40,
                                borderRadius: "50%",
                                background: "#8b5a2b",
                                border: "none",
                                cursor: isplaying ? "pointer" : "default",
                            }}
                       >
                        {i===molepostion?Mole : ''}
                  </button>
              )
          })}
          
          <button 
            id="buttonstart"
            onClick={startgame}
            disabled={isplaying}
          >
            {isplaying ? 'playing...' : isfinished? "playagain " : "start"}
            </button>   

          <div id="scoreboareddiv">
            <h3 id="scoreboarednames">score boared</h3>
            {scorehistory.length === 0 ? <h1>not game playing yet</h1> : 
            <ol id="score-collect">
              {scorehistory.map((scores , i)=>{
                return(
                  <li id="scores" key={i}>
                    game{i+1} : {scores}
                  </li>
                )
              })}
            </ol>
            }
          </div>
            
      </div>
  )
}

export default App
