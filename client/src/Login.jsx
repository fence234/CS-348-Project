import './styles.css';
import {useState} from 'react';
import {loginUser} from './services/UserService.jsx'
import {useNavigate} from "react-router-dom";

export default function Login() {

     localStorage.clear()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const userDto = {
            username: username,
            password: password
        };

        try {
            let loginJson = {
                username: userDto.username,
                password: userDto.password
            }
            const userData = await loginUser(JSON.stringify(loginJson))

            if (userData.status === 200) {
                localStorage.setItem('token', "LoggedIn")
                localStorage.setItem('uid', userData.data.uid)
                console.log("login successful, uid is " + localStorage.getItem('uid'))
                navigate('/')

            } else {
                setError(userData.message)
            }
        } catch (error) {
            console.log(error)
            if (error.status === 403) {
                setError("Username not in Database, please register or try with a valid username")
            } else if (error.status === 401) {
                setError("password is incorrect, please try again")
            } else {
                setError(error.message)
            }
            setTimeout(()=>{
                setError('')
            }, 5000)
        }
    }

    return(
        <div>
            <h2>Login</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Username: </label>
                    <input type="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                </div>
                <div className="form-group">
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    )
}