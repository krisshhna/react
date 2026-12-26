import { useEffect, useState } from "react";
import { CommonService } from "../../services/common.service";
import { form, loginSchema } from "../common/common";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../redux/slices/auth";

export const Login = ()=>{
    const navigate = useNavigate();
    const dispatch = useDispatch();

    let {register, getValues, setValue, handleSubmit, formState:{isValid, errors}} = form.imp.useForm({
        resolver:form.imp.zodResolver(loginSchema),
        mode:'onSubmit',
        defaultValues:{userName:'', password:''}
    });

    const subRecord = async (data)=>{
        let response = await CommonService.login(data);
        let records = response.data;

        if(response.data.status){
            dispatch(login({
                token:{
                    accessToken:    records.result.accessToken,
                    refreshToken:   records.result.refreshToken,
                    name:           'krishna',
                },
                isLoggedIn:         true
            }));
            navigate('/admin/dashboard');
        }
    }
    const errRecord = (error)=>{
        console.log('error',error);
    }

    return (
        <>
            <h3>Login</h3>

            <form onSubmit={(e)=>{handleSubmit(subRecord, errRecord)(e)}}>
                <div className="row">
                    <label>User Name</label>
                    <input type="text" {...register('userName')}/>
                    <span>{errors?.userName?.message}</span>
                </div>

                <div className="row">
                    <label>Password</label>
                    <input type="password" {...register('password')}/>
                    <span>{errors?.password?.message}</span>
                </div>
                <button type="submit">Submit Record</button>
            </form>
        </>
    )
}
export default Login;