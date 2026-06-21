import axios from 'axios'

const service = axios.create({
    baseURL:'',
    timeout:8000
})

service.interceptors.request.use(confing =>{
    const token = localStorage.getItem('token')
    if(token)confing.headers.Authorization = token
    return confing
})

service.interceptors.response.use(res=>{
    return res.data 
},err=>{
    return Promise.reject(err)
}
)

export default service