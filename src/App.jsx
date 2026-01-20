
import { useEffect, useState } from 'react';
import './App.css'

function App() {

  const [results, setresults] = useState([]);
  const [input, setInput] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [cache, setCache] = useState({});


  //                                making API call
  const fetchData = async () => {
    if (cache[input]) {
      console.log("cache return : ", input)
      setresults(cache[input]);
      return;
    }                                   //   next time will not make API call.
    console.log("API CALL : ", input);
    const data = await fetch(`https://dummyjson.com/recipes/search?q=` + input); // to get result according to  i/p __  link + input
    const json = await data.json();
    setresults(json?.recipes);
    setCache(prev => ({ ...prev, [input]: json?.recipes })); // cache is stored  
  }

  //                                  Input change ? make API call : no ; 
  useEffect(() => {
    const timer = setTimeout(fetchData, 300);

    return () => {
      clearTimeout(timer)
    };
  }, [input])

  return (
    <>
      <main id="content">

        <div className="App">

          <h1 className='heading'> Autocomplete Search Bar</h1>

          {/*   input value  */}
          <div>
            <input
              type="text"
              className="search-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setShowResults(true)}
              onBlur={() => setShowResults(false)}

            />

            {/*    api results here  */}
            {showResults &&
              (<div className='results-container'>
                {results.map((r) => (
                  <span className='each-result' key={r.id}> {r.name} </span>
                ))}
              </div>)
            }

          </div>

        </div>
      </main>
    </>
  )
}

export default App


