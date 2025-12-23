import { useDispatch, useSelector } from "react-redux";
import cartSlice from "../redux/Cartslice";

const Cart = () => {
    const cartProudcts =  useSelector((state) => state.catrs)
    
    const dispatch =  useDispatch()
    
    const {remove, changeQuantity, clearCart} = cartSlice.actions
    
    const calculateTotal = () => {
        let total  = 0
        cartProudcts.map((product) => {
            total += product.quantity + product.price
        })
        return total;
    }

    return(
        <div className=" flex flex-col justify-around gap-50 ">
            <div>
                {cartProudcts.map((product, index) => (
                    <div key = {index}>
                        <div className="flex justify-center items-center gap-5 bg-transparent my-2">
                          
                            <img src = {product.image} className="w-20"/>
                           
                            <button 
                                className="text-orange-400"
                                disabled = {product.quantity <= 1}
                                onClick={() => {dispatch(changeQuantity({id : product.id , change: -1 }))}}
                            >-</button>
                           
                            <p className="text-white">{product.quantity} </p>
                           
                            <button 
                                className="text-blue-500"
                                onClick={() => {dispatch(changeQuantity({id: product.id, change: 1}))}}
                            >+</button>
                           
                            <p className="text-amber-300">{product.title} </p>
                           
                            <p className="text-orange-400">{product.price}$</p>
                           
                            <p className="text-green-500">
                                total price is : {product.price * product.quantity}$
                            </p>
                           
                            <button 
                                className="text-red-500"
                                onClick={() => {dispatch(remove({id: product.id}))}}
                            >remove</button>
                        </div>
                        <hr />
                    </div>
                ))}    
            
            </div>
            <div className="flex items-center gap-3">
             
                <p className="text-amber-50">total price of all products is: {calculateTotal()}$</p>
             
                <button 
                    className="text-red-500" 
                    onClick={() => {dispatch(clearCart())}}
                >Clear Cart</button>
            </div>
        </div>
    )
}

export default Cart;