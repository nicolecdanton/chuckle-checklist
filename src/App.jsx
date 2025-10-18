import { useState } from "react";
import { useEffect } from "react";
import { addJoke, toggleToldStatus, deleteJoke } from "./services/jokeService"
import "./App.css"



export const App = () => {
  const [userInput, setUserInput] = useState("");
  const [allJokes, setAllJokes] = useState([]); // all jokes from the API
  const [untoldJokes, setUntoldJokes] = useState([]); // jokes with told: false
  const [toldJokes, setToldJokes] = useState([]); // jokes with told: true
  
  

  // Fetch all jokes from the database on initial render
 useEffect(() => {
    const fetchJokes = async () => {
    const response = await fetch("http://localhost:8088/jokes");
    const jokesArray = await response.json();
    setAllJokes(jokesArray);
  };

  fetchJokes();
}, []); //<- dont forget the dependency array; this makes sure this runs to intialize


useEffect(() => {
  const untold = allJokes.filter((joke) => joke.told === false);
  const told = allJokes.filter((joke) => joke.told === true);
  setUntoldJokes(untold);
  setToldJokes(told);
}, [allJokes]); // the dependency here is saying this runs whenever allJokes changes


  //when the Add button is clicked, i want to run my addJoke function to figure out what data gets POSTed or PATCHed and clear the input box
  const handleAddJoke = async () => {
    if (userInput.trim() === "") return; // simple guard against empty input

    await addJoke(userInput); // call your service function

    setUserInput(""); // clear the input box after adding/updating


    // 👇 Re-fetch jokes so state stays in sync
    const response = await fetch("http://localhost:8088/jokes");
    const updatedJokes = await response.json();
    setAllJokes(updatedJokes);
  };



  return (<div className="app-container">
    <div className="joke-add-form">
      <h2>Add Joke</h2>
      <input 
        className="joke-input" 
        type="text" 
        placeholder="New One Liner" 
        value={userInput} 
        onChange={(event) => {
            setUserInput(event.target.value)
        }}/>
      <button className="joke-input-submit" onClick={handleAddJoke}>Add</button>
  </div>


  {/* 🔹 Lists Section */}
      <div className="joke-lists-container">
        {/* Untold Jokes */}
        <div className="joke-list-container">
          <h2>
            Untold Jokes <span className="untold-count">({untoldJokes.length})</span>
          </h2>
          <ul>
            {untoldJokes.length === 0 ? (
              <li>No untold jokes left — tell some new ones!</li>
            ) : (
              untoldJokes.map((joke) => (
                <li className="joke-list-item" key={joke.id}>
                  <p className="joke-list-item-text">{joke.oneLiner}</p>
                  <button className="joke-list-action-toggle"
                          onClick={async () => {
                              await toggleToldStatus(joke);
                              const response = await fetch("http://localhost:8088/jokes");
                              const updatedJokes = await response.json();
                              setAllJokes(updatedJokes);
                              }}>
                    Mark as Told
                  </button>
                  <button className="joke-list-action-delete"
                          onClick={async () => {
                            await deleteJoke(joke.id);
                            const res = await fetch("http://localhost:8088/jokes");
                            const updatedJokes = await res.json();
                            setAllJokes(updatedJokes);
                          }}>
                    Delete
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Told Jokes */}
        <div className="joke-list-container">
          <h2>
            Told Jokes <span className="told-count">({toldJokes.length})</span>
          </h2>
          <ul>
            {toldJokes.length === 0 ? (
              <li>You haven’t told any jokes yet!</li>
            ) : (
              toldJokes.map((joke) => (
                <li className="joke-list-item" key={joke.id}>
                  <p className="joke-list-item-text">{joke.oneLiner}</p>
                   <button className="joke-list-action-toggle"
                          onClick={async () => {
                              await toggleToldStatus(joke);
                              const response = await fetch("http://localhost:8088/jokes");
                              const updatedJokes = await response.json();
                              setAllJokes(updatedJokes);
                              }}>
                    Mark as Untold
                  </button>
                   <button className="joke-list-action-delete"
                          onClick={async () => {
                            await deleteJoke(joke.id);
                            const res = await fetch("http://localhost:8088/jokes");
                            const updatedJokes = await res.json();
                            setAllJokes(updatedJokes);
                          }}>
                    Delete
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
</div>
)}