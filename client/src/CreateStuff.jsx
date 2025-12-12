import './styles.css';
import { useEffect, useState } from 'react';
import {createBoard} from './services/BoardService.jsx'
import {createUser} from './services/UserService.jsx'

export default function CreateStuff() {

    const [userData, setUserData] = useState({
        uid: '',
        username: '',
        bio: '',
    })
    const [boardData, setBoardData] = useState({
        bid: '',
        boardname: '',
        desc: ''
    })
    const [signature, setSignature] = useState("")

    const handleUserChange = async (e) => {
        const {name, value} = e.target
        setUserData({...userData, [name]: value})
    };
    const handleBoardChange = async (e) => {
        const {name, value} = e.target
        setBoardData({...boardData, [name]: value})
    };

    const handleCreateUser = async (e) => {
        e.preventDefault()
        try {
            let userJson = {
                username: userData.username,
                bio: userData.bio,
                signature: signature
            }
            console.log("user json:" + JSON.stringify(userJson))
            res = await createUser(userJson)
        }
        catch (error) {
            console.log(error.response)
        }
    }
    const handleCreateBoard = async (e) => {
        e.preventDefault()
        try {
            let boardJson = {
                boardname: boardData.boardname,
                desc: boardData.desc
            }
            console.log("board is:" + JSON.stringify(boardJson))
            res = await createBoard(boardJson)
            console.log(res)
        }
        catch (error) {
            console.log(error.response)
        }
    }

    return (
        <div>
            <form onSubmit={handleCreateUser}>
                <label> Username
                    <input type="text" name="username" value={userData.username} onChange={handleUserChange} required/>
                </label>
                <label htmlFor="bio">Bio</label>
                <input type="text" name="bio" value={userData.bio} onChange={handleUserChange} required/>
                <label htmlFor="sig">Signature</label>
                <input type="text" name="sig" value={userData.signature} onChange={e => setSignature(e.target.value)} required/>
                <button type="submit">Create User!</button>
            </form>
            <form onSubmit={handleCreateBoard}>
                <label htmlFor="boardname">Board Name</label>
                <input type="text" name="boardname" value={boardData.boardname} onChange={handleBoardChange} required/>
                <label htmlFor="desc">Board Desc</label>
                <input type="text" name="desc" value={boardData.desc} onChange={handleBoardChange} required/>
                <button type="submit">Create Board!</button>
            </form>
        </div>
    )
}