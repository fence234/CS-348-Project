import './styles.css';
import { useEffect, useState } from 'react';
import {getMessageById, updateMessage, deleteMessage, getPost} from './services/MessageService.jsx'
import {getUserById} from './services/UserService.jsx'

export default function Message({uid, mid, bid}) {
    const [message, setMessage] = useState({
        mid: '',
        body: '',
        post_time: ''
    })
    const [userData, setUserData] = useState({
        uid: '',
        username: '',
        bio: '',
        signature: ''
    })
    const [isClicked, setClicked] = useState(false)
    const [newMessage, setNewMessage] = useState('')

    useEffect(()=> {
        getMessageById(mid)
            .then((res)=> {
                setMessage(res.data)
            })
            .catch ((e) => {
                console.log(e)
            })
        getPost(mid)
            .then((res)=> {
                const uid = res.data.uid
                getUserById(uid)
                    .then((res)=> {
                        setUserData(res.data)
                    })
                    .catch((e) => {
                        console.log(e)
                    })
            })
            .catch((e) => {
                console.log(e)
            })
    },[])
    const handleMessageChange = (e) => {
        setNewMessage(e.target.value)
    }
    function onClick() {
        setClicked(!isClicked);
    }

    const handleEdit = async (e) => {
        e.preventDefault()
        try {
            let edit = {
                'body': newMessage
            }
            console.log("going to submit message " + JSON.stringify(edit))
            const res = await updateMessage(message.mid, edit)
            console.log(res)
        }
        catch (e) {
            console.log(e)
        }
        window.location.reload(true)
    }
    const handleDelete = async (e) => {
        e.preventDefault()
        try {
            const res = await deleteMessage(mid)
            console.log(res)
        }
        catch (e) {
            console.log(e)
        }
        window.location.reload(true)
    }

    return (
        <>
            <tr>
                <td>{userData.username}:</td>
                <td>
                    <div>{message.body}</div>
                    <div className='subscripts'>{userData.signature}</div>
                    <div className='subscripts'>{message.post_time}</div>
                </td>
                <td>{isClicked ? 
                    <form onSubmit={handleEdit}>
                        <textarea value={newMessage} onChange={handleMessageChange}/>
                        <button type="submit" onClick={handleEdit}>submit</button>
                    </form> :
                    <button onClick={onClick}>Edit</button>
                }</td>
                <td><button onClick={handleDelete}>Delete</button></td>
            </tr>
        </>
    )
}