import axios from "axios"

const MESSAGE_API_BASE_URL = "http://localhost:5000/api/messages"
const POST_API_BASE_URL = 'http://localhost:5000/api/posts'

export function getMessageById(mid){
    return axios.get(MESSAGE_API_BASE_URL + '/' + mid)
}

export function createMessage(messageDto) {
    return axios.post(MESSAGE_API_BASE_URL, messageDto, {
        headers: {
            "Content-Type": "application/json",
        }
    })
}

export function getPost(mid) {
    return axios.get(POST_API_BASE_URL + '/' + mid)
}

export function postMessage(dto) {
    console.log("dto in postMessage is "+JSON.stringify(dto))
    return axios.post("http://localhost:5000/api/posts", dto, {
        headers: {
            "Content-Type": "application/json",
        }
    })
}

export function updateMessage(mid, messageDto) {
    try {
        console.log("in updateMessage:" + messageDto)
        return axios.patch(MESSAGE_API_BASE_URL +  "/"+ String(mid), messageDto, {
            headers: {
                'Content-Type': 'application/json'
            },
        })
    }
    catch (error) {
        console.log(error);
    }
}

export function deleteMessage(mid){
    return axios.delete(MESSAGE_API_BASE_URL + '/' + mid);
}

export function getMessagesByFilters(start_date, end_date, uid) {
    let url = 'http://localhost:5000/api/filter?'
    if (start_date)
        url += 'start_date=' + start_date
    if (end_date)
        if (url == 'http://localhost:5000/api/filter?') url += 'end_date=' + end_date
        else url += '&end_date=' + end_date
    if (uid)
        if (url == 'http://localhost:5000/api/filter?') url += 'uid=' + uid
        else url += '&uid=' + uid

    return axios.get(url)
}

export function getMessagesByBoard(bid) {
    return axios.get('http://localhost:5000/api/boards/' + bid + '/messages')
}