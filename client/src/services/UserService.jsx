import axios from "axios"

const USER_API_BASE_URL = "http://localhost:5000/api/users"

export function getUserById(uid){
    return axios.get(USER_API_BASE_URL + '/' + uid);
}

export function createUser(userDto) {
    return axios.post(USER_API_BASE_URL, userDto, {
        headers: {
            "Content-Type": "application/json",
        }
    })
}

export function updateUser(uid, userDto) {
    try {
        console.log("in updateUser:" + userDto)
        return axios.put(USER_API_BASE_URL +  "/"+ String(uid), userDto, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: userDto
        })
    }
    catch (error) {
        console.log(error);
    }
}

export function getUsersByBoard(bid) {
    return axios.get(`http://localhost:5000/api/boards/${bid}/users`)
}

export function loginUser(userDto){
    try {
        return axios.post(USER_API_BASE_URL + '/login', userDto, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
    } catch (e) {
        console.log(error);
    }
}