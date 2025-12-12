import axios from "axios"

const BOARD_API_BASE_URL = "http://localhost:5000/api/boards"

export function getBoards(){
    return axios.get(BOARD_API_BASE_URL)
}

export function getBoardById(bid){
    return axios.get(BOARD_API_BASE_URL + '/' + bid);
}

export function createBoard(boardDto) {
    return axios.post(BOARD_API_BASE_URL, boardDto, {
        headers: {
            "Content-Type": "application/json",
        }
    })
}

export function updateBoard(bid, boardDto) {
    try {
        console.log('in updateUser:' + messageDto)
        return axios.put(BOARD_API_BASE_URL +  '/'+ String(bid), boardDto, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: boardDto
        })
    }
    catch (error) {
        console.log(error);
    }
}