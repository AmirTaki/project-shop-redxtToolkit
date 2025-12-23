import { useSelector } from "react-redux";

const Cart = () => {
    const cartProudcts =  useSelector((state) => state.catrs)
    const list = [1,2]
    return(
        <div className=" flex flex-col justify-around gap-50 ">
            <div>
                {list.map((product) => (
                    <div>
                        <div className="flex justify-center items-center gap-5 bg-transparent my-2">
                            <img src = {product.image} />
                            <button className="text-orange-400">-</button>
                            <p className="text-white">{product.quantity} 90</p>
                            <button className="text-blue-500">+</button>
                            <p className="text-amber-300">{product.title} title</p>
                            <p className="text-orange-400">{product.price}price</p>
                            <p className="text-green-500">total price is : 10$</p>
                            <button className="text-red-500">remove</button>
                        </div>
                        <hr />
                    </div>
                ))}    
            
            </div>
            <div className="flex items-center gap-3">
                <p className="text-amber-50">total price of all products is: 100$</p>
                <button className="text-red-500" >Clear Cart</button>
            </div>
        </div>
    )
}

export default Cart;