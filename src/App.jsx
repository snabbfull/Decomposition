import './App.css'
import { Weather } from './components/Weather.jsx'
import { News } from './components/News.jsx'
import { SearchBar } from './components/SearchBar.jsx'
import { Ether } from './components/Ether.jsx'
import { TvProgram } from './components/TvProgram.jsx'
import { Visited } from './components/Visited.jsx'

function App() {

  return (
    <div className="app-container">
      <div className="left-panel">
        <SearchBar />
        <Weather />
        <TvProgram />
      </div>
      <div className="center-panel">
        <News />
        <Ether />
      </div>
      <div className="right-panel">
        <Visited />
      </div>
    </div>
  )
}

export default App
