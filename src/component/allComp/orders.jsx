import { useSelector } from "react-redux";

export const Orders = ()=>{
    const {token, isLoggedIn} = useSelector(state=>state.auth);
    return (
        <>
            <h3>Orders, hello {token.name}!!</h3>
        </>
    )
}
export default Orders;