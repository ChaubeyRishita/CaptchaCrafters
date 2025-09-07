import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ServicePage from './pages/ServicePage'
import About from './pages/About'
import Contact from './components/Contact'
import Header from './components/Header'
import Signup from './pages/SignUp'
import Login from './pages/Login'
import { Toaster } from 'sonner'
import Documentation from './pages/Documentation'

function App() {

  return (
    <>

    <HashRouter>
      <Toaster richColors />
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<ServicePage />} />
        <Route path='/docs' element={<Documentation />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact/>} />
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </HashRouter>
    </>
  )
}

export default App
