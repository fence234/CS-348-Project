import './App.css'
import './styles.css'
import Home from './Home.jsx'
import Board from './Board.jsx'
import CreateStuff from './CreateStuff.jsx'
import Login from './Login.jsx'
import { BrowserRouter as Router, Route, Link, Routes, useNavigate} from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  return (
    <>
      <Router>
        <div>
          <Menu/>
          <Routes>
            <Route path="/board/:bid" element={<Board />}/>
            <Route path="/" element={<Home />}/>
            <Route path="/create_stuff" element={<CreateStuff />}/>
            <Route path="/login" element={<Login/>}/>
          </Routes>
        </div>
      </Router>
    </>
  )
}

function Menu() {
  const navigate = useNavigate()
  function handleSignout() {
        localStorage.clear();
        navigate("/login");
    }

  return (
    <div className="menu-bar">
        <Link to="/" className="menu-button"><button>Home</button></Link>
        <Link to="/create_stuff" className="menu-button"><button>Create Data</button></Link>
        <button onClick={handleSignout}>Sign Out</button>
    </div>
  )
}

export default App
