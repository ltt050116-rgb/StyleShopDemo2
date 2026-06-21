import request from '../utils/request'

export const loginApi= (userInfo)=>{
    return new Promise((resovlve,reject)=>{
        setTimeout(()=>{
            if(userInfo.usernamer && userInfo.password){
                resovlve({
                    tonken:'mock-token-123456',
                    name:userInfo.username
                })
            }else{
                reject('账号密码比如为空')
            }
        },600)
    })
}