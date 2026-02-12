
import { useState } from 'react'
import './App.css'
import Header from './components/header/header'
import Side from './components/sidebar/side'
import Videos from './components/videopage/video'
function App() {

  const [query , setQuery] = useState("")
  return (
    <div className="container">
      <Header query={query} setQuery={setQuery} />
        <Side />
      <Videos query={ query} />
    </div>
  )
}

export default App
