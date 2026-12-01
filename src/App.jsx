
import { Routes ,Route } from 'react-router-dom'
import Home from './Home.jsx'
import Profile from './Profile.jsx'
import Settings from './Settings.jsx'
import Theme from './Theme.jsx'

function App() {
 
  return (
    <Routes>
      <Route path="/" element ={<Home/>}/>
      <Route path="/profile" element = {<Profile/>} />
      <Route path="/settings" element = {<Settings/>} />
      <Route path="/theme"element={<Theme/>}/>
    </Routes>
  )
}

export default App
