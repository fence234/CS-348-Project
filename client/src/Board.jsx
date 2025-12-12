import './styles.css';
import { useEffect, useState } from 'react';
import {useParams} from 'react-router-dom';
import {getBoardById} from './services/BoardService.jsx'
import {createMessage, postMessage, getMessagesByBoard, getMessagesByFilters} from './services/MessageService.jsx'
import {getUsersByBoard} from './services/UserService.jsx'
import Message from './Message.jsx'

export default function Board() {
    const [data, setData] = useState({
        'bid': '',
        'boardname': '',
        'desc': ''
    })
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [filterUID, setFilterUID] = useState('')
    const [searched, setSearched] = useState ([])
    let {bid} = useParams()

    const [messages, setMessages] = useState([])
    const [newMessage, setNewMessage] = useState('')
    const [users, setUsers] = useState([])
    const handleMessageChange = (e) => {
        setNewMessage(e.target.value)
    }
    const handlePosterChange = (e) => {
        setPoster(e.target.value)
    }
    
    useEffect(() => {
        getBoardById(bid)
            .then((res)=> {
                setData(res.data)
            })
            .catch ((e) => {
                console.log(e)
            })
        getMessagesByBoard(bid)
            .then((res) => {
                setMessages(res.data)
                console.log(messages)
            })
            .catch ((e) => {
                console.log(e)
            })
        getUsersByBoard(bid)
            .then((res) => {
                setUsers(res.data)
            })
            .catch((e)=> {
                console.log(e)
            })
    }, [])

    const handlePostMessage = async (e) => {
        e.preventDefault()
        try {
            let messageJson = {
                body: newMessage
            }
            const res = await createMessage(messageJson)
            console.log("create message" + res)

            let postJson = {
                uid: localStorage.getItem("uid"),
                mid: res.data.mid,
                bid: bid
            }
            console.log("going to make post " + JSON.stringify(postJson))
            const res_two = await postMessage(postJson)
            console.log("post message:" + res)
            setMessages(prevMessages => [...prevMessages, res_two.data])

            setNewMessage('')
            setPoster('')
        }
        catch (e) {
            console.log(e)
        }
    }

    const handleSearch = async (e) => {
        e.preventDefault()
        try {
            console.log(startDate + endDate + filterUID)
            const res = await getMessagesByFilters(startDate, endDate, filterUID)
            setSearched(res.data)
        }
        catch (e) {
            console.log(e)
        }
    }

    return (
        <>
            <div className="board_header">
                <h1>{data.boardname}</h1>
            </div>
            <div className="board_body">
                <table className="board_messages">
                    <thead>
                        <tr>
                            <th>
                                {data.desc}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {messages.map(message => (<Message key={message.mid+message.timestamp} mid={message.mid} bid={bid}/>))}
                    </tbody>
                </table>
            </div>
            <div className= "send_message">
                <form onSubmit={handlePostMessage}>
                    <textarea value={newMessage} onChange={handleMessageChange}/>
                    <button type="submit">Post!</button>
                </form>
            </div>
            <div className="filters">
                <h1>Search something?</h1>
                <form onSubmit={handleSearch}>
                    <label>user?
                        <select value={filterUID} onChange={(e)=>setFilterUID(e.target.value)}>
                            <option value="">Select user</option>
                            {users.map(user => (<option key={user.uid} value={user.uid}>{user.username}</option>))}
                        </select>
                    </label>
                    <label>start date?<input value={startDate} onChange={(e)=>setStartDate(e.target.value)}/></label>
                    <label>end date?<input value={endDate} onChange={(e)=>setEndDate(e.target.value)}/></label>
                    <button type="submit">Search</button>
                </form>
            </div>
            <div className='search_section'>
                {searched.length > 0 ? (
                    <table>
                    <thead>
                        <tr>
                            <th>Search Results</th>
                        </tr>
                    </thead>
                    <tbody>
                        {searched.map(searchres => (<Message key={searchres.mid} mid={searchres.mid} bid={bid}/>))}
                    </tbody>
                    </table>
                    ) :
                    (<p>Search something?</p>)
                }
            </div>
        </>
    )
}