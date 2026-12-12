import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Stats from './pages/Stats'
import Favorites from './pages/Favorites'
import Hidden from './pages/Hidden'
import Bubbles from './components/Bubbles' 
import Sprinkles from './components/Sprinkles'

import { TaskProvider } from './context/TaskContext'

function App() {
  return (
    <TaskProvider>
      <Bubbles /> 
      <Sprinkles />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/stats' element={<Stats />} />
        <Route path='/favorites' element={<Favorites />} />
        <Route path='/hidden' element={<Hidden />} />
      </Routes>
    </TaskProvider>
  )
}

export default App