

import './App.css';

import Restaurants from './components/Restaurants';

const App = () => {

  return (
    <div className="App" >
      <h1>Twin Cities Must-Eats!</h1>
      <h2>Looking for a place to grab a bite? Check this out!</h2>
      <Restaurants></Restaurants>

    </div>
  )
}


export default App