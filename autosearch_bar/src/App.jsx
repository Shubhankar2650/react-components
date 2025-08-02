import React, { useEffect } from 'react';
import './App.css';

const App = () => {
  const [input, setInput] = React.useState('');
  const [fetchedData, setFetchedData] = React.useState([]);

  const fetchData = async () => {
    const response = await fetch('https://dummyjson.com/recipe/search?q=' + input);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    // console.log(data);
    setFetchedData(data.recipes || []);
    console.log('Fetched data:', data.recipes);
  }

  useEffect(() => {
    console.log('Input changed:', input);
    fetchData();
  }, [input]);

  return (
    <div className='container'>
      <input type="text" className="autosearch" id="autosearch" value={input} onChange={(e) => setInput(e.target.value)} />

      <div className='autosearch-bar-result'>
        {fetchedData.map((item) => {
          return (
            <span className='recipieslist'>{item.name}</span>
          )
        })}
      </div>

    </div>
  )
}

export default App;