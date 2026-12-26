import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CommonService } from "../../services/common.service";
import { login } from "../redux/slices/auth";

export const Dashboard = ()=>{
    let dispatch = useDispatch();
    const {token, isLoggedIn} = useSelector(state => state.auth);
    useEffect(()=>{
        CommonService.guardCheck(token.accessToken).then((res)=>{
            console.log(res);
            console.log(res.status);
            console.log(res.statusCode);
        }).catch((err)=>{
            if(err.response?.status === 401){
                CommonService.refresh({refresh:token.refreshToken}).then((res)=>{
                    dispatch(login({
                        token:{accessToken:res.data.result.accessToken, refreshToken:res.data.result.refreshToken}
                    }));
                    CommonService.guardCheck(res.data.result.accessToken);
                }).catch((err)=>{
                    console.log(err);
                });
            }else{  
                console.log('navigate and logout');
            }
        })
    });
    if(isLoggedIn){
        return (
        <>
            <h3>Dashboard, Hello {token.name}!!</h3>
        </>
     )
    }else{
        return (
            <>
                <h3>In valid login credentials</h3>
            </>
        )
    }
    
}
export default Dashboard;