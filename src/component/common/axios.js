import axios from 'axios';
import { store } from '../redux/store';

const api = axios.create({
    baseURL:       'http://localhost:8523/urb/',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
});
api.interceptors.request.use(
    (config)=>{
        let tokenType = config.authConfig;
        let token = '';
        switch(tokenType){
            case 'accessToken':
                token = store.getState().auth.token.accessToken;
            break;

            case 'refreshToken':
                token = store.getState().auth.token.refreshToken;
            break;

            default:
                token = '';
                console.log('inside empty');
            break;
        }
        config.headers.Authorization = `Bearer ${token}`;
        return config;
    },(error)=>{
        return Promise.reject(error);
    }
)
export default api;