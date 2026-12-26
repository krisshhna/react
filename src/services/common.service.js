import api from "../component/common/axios";

export const CommonService = {
    login:(rec)=>{
        return api.post(`user/login`, rec,{authConfig:''});
    },
    guardCheck:(auth)=>{
        return api.get('user/guardCheck', {authConfig:'accessToken'});
    },
    refresh:(rec)=>{
        return api.post(`user/refresh`,rec,{authConfig:'refreshToken'});
    },
    allOrders:()=>{
        return api.get('');
    },
    singleOrder:(id)=>{
        return api.get('');
    },
    allUser:()=>{
        return api.get('');
    }
}