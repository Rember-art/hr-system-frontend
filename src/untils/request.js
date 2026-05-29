import axios, { create } from "axios";

const request = axios.create({
  baseURL :'http://localhost:8082',
  timeout : 5000
})

// 请求拦截器
request.interceptors.request.use(
    (config)=>{
        //token拦截放这里
        
        return config;
    },
     (error)=>{
        return Promise.reject(error);
     }
);

//响应拦截器
request.interceptors.response.use(
    (response)=>{
        const res = response.data;
        if(res.code !== 200){
             alert(res.message || 'エラーが発生しました');
             return Promise.reject(new Error(res.message));
        }
        return res.data;
    },
    (error)=>{
        alert('サーバーエラーが発生しました');
        return Promise.reject(error);
    }
);

export default request;