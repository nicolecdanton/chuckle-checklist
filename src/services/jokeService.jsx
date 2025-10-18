

// Function to add a new joke to the database
export const addJoke = async(userInput) => {
    //GET all jokes
    const response = await fetch("http://localhost:8088/jokes")
    const jokes = await response.json() //converts to JS array
  
    //Does the joke already exist?
    const existingJoke = jokes.find((joke) => joke.oneLiner === userInput);

     // 3️⃣ If it exists, mark it as told
    if (existingJoke) {
        existingJoke.told = true;

        // Use PATCH to update just that one property
        await fetch(`http://localhost:8088/jokes/${existingJoke.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ told: true }),
        });
    }
    
    
    // 4️⃣ If it doesn’t exist, add a new one
    else {
        const newJoke = {
            oneLiner: userInput,
            told: false,
            };

        const addResponse = await fetch("http://localhost:8088/jokes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newJoke),
            });
    }
}




//add a button each joke list item to either mark manually move from told to untold, or untold to told.
export const toggleToldStatus = async (joke) => {
    let newToldStatus;

    if (joke.told === true) {
        newToldStatus = false;
    } 
    else {
        newToldStatus = true;
    }

    const updatedJoke = {         //update the updatedJoke object key::value
        told: newToldStatus 
        };

  await fetch(`http://localhost:8088/jokes/${joke.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedJoke),
  });
};



// Function to delete a joke
export const deleteJoke = async (id) => {
  await fetch(`http://localhost:8088/jokes/${id}`, {
    method: "DELETE",
  });
};