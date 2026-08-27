import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Create from './pages/Create'
import NotFound from './pages/NotFound'
import BlogDetail from './pages/BlogDetail'

export default function App() {

  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="content">
            <Routes>
              <Route exact path="/" element={ <Home /> }/>
              <Route path="/create" element={ <Create /> }/>
              <Route path="/blog/:id" element={ <BlogDetail /> }/>
              <Route path="*" element={ <NotFound /> }/>
              {/*<Route path="/home" element={ <Home /> }/>*/}
            </Routes>
        </div>
      </div>
    </Router>
  )
}
