import { useDispatch, useSelector } from "react-redux";
import { allListing, formater } from "../common/common";
import { createCart, clearCart, likItem} from "../redux/slices/cart";
import { useEffect } from "react";

const CartListing = ()=>{
    let dispatch = useDispatch();
    let {items} = useSelector(state=>state.cart);
    let allKeys = Object.keys(items).map(Number);

    const addToBag = (rId, quantity, type)=>{
        let updQuantity = items[rId] || 0;
        updQuantity = type === 'add' ? updQuantity + quantity : Math.max(0, updQuantity - quantity);
        let results = {...items};

        if(updQuantity === 0){
            delete results[rId];
        }else{
            results[rId] = updQuantity;
        }
        dispatch(createCart({
            items:results
        }));
    }

    return (
        <>
            <h2>Cart Listing records</h2>
            <button>ClearCart</button>

            <div className="product-container">
                {allListing.map((item, index)=>(
                    <div className="product-card" key={item.id}>
                        <h5>{item.name}</h5>
                        <p>Price : {formater(item.price)}/-</p>
                        <div className="mergeButton">
                            {allKeys.includes(item.id) ? (
                                <>
                                    <button  onClick={()=>{addToBag(item.id,1,'sub')}}>-</button>
                                    <button>{items[item.id]}</button>
                                    <button  onClick={()=>{addToBag(item.id,1,'add')}}>+</button>
                                </>
                            ):( 
                                <>
                                    <button onClick={()=>{addToBag(item.id,1,'add')}}>Add to Bag </button>
                                    <button>❤️ ♡ </button>
                               </>
                             )}
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
export default CartListing;