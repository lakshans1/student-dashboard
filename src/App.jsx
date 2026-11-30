
import { Routes ,Route } from 'react-router-dom'
import Home from './Home.jsx'
import Profile from './Profile.jsx'
import Settings from './Settings.jsx'

function App() {
 
  return (
    <Routes>
      <Route path="/" element ={<Home/>}/>
      <Route path="/profile" element = {<Profile/>} />
      <Route path="/settings" element = {<Settings/>} />
    </Routes>
  )
}

export default App
