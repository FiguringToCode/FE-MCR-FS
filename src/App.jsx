import { useState } from 'react'
import { Header } from './components/Header'
import { Jobs } from './pages/Jobs'
// import './App.css'

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <Header />
      <Jobs searchTitle={search} setSearchTitle={setSearch} />
    </>
  )
}

export default App
