import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "./redux/slices/auth";

export const Menu = ()=>{
        let {token, isLoggedIn} = useSelector(state=>state.auth);
        let dispatch = useDispatch();
        let navigate = useNavigate();

        const menu = [{id:1, name:'Login', label:'Login', link:"login", order:1, status:!isLoggedIn},
                {id:2, name:'dashboard', label:'Dashboard', link:"admin/dashboard", order:3, status:isLoggedIn},
                {id:3, name:'orders', label:'Orders', link:"admin/orders", order:4, status:isLoggedIn},
                {id:4, name:'users', label:'Users', link:"admin/users", order:5, status:isLoggedIn},
                {id:5, name:'cart', label:'Cart', link:"cart", order:2, status:isLoggedIn},
                {id:6, name:'logout', label:'Logout', order:6, status:isLoggedIn},
                {id:7, name:'cart', label:'Cart', link:"cart", order:1, status:!isLoggedIn},
                {id:8, name:'courier', label:'Courier', link:"courier", order:3, status:!isLoggedIn},
              ];

        const handleLogout = ()=>{
            dispatch(logout());
            navigate('/login');
        }
    return (
        <>
            <ul>
                {menu.sort((x,y)=>x.order-y.order).filter((x)=>x.status).map((item,index)=>(
                <li key={item.id}>
                    {item.id === 6 ? (
                        <button onClick={()=>handleLogout()}>{item.label}</button>
                    ):(
                        <Link to={item.link}> {item.label}</Link>
                    )}
                </li>
                ))}
            </ul>
        </>
    )
}
export default Menu;