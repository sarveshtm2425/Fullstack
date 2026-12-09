import axios from "axios"

const API = axios.create({
    baseURL:"https://fullstack-nrws.vercel.app"
})
export default API;