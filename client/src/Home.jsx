import './styles.css'
import { useEffect, useState } from 'react'
import {getBoards} from './services/BoardService.jsx'
import {useNavigate} from 'react-router-dom'
import BoardLink from './BoardLink.jsx'

export default function Home() {
    const [boards, setBoards] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        const uid = localStorage.getItem("uid")
        console.log("uid is: " + uid)

        if (!uid) {
            navigate('/login')
        }
        getBoards()
            .then ((res) => {
                setBoards(res.data)
            })
            .catch ((e) => {
                console.log(e)
            })
    }, [])

    return (
        <>
            <div>
                <table>
                    <thead><td>Available Boards</td></thead>
                    <tbody>
                        {boards.map(board => (<BoardLink key={board.bid} data={board}/>))}
                    </tbody>
                </table>
            </div>
        </>
    )
}