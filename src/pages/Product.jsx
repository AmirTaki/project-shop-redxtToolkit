import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchproduct } from "../redux/ProductSlice"
import cartSlice from "../redux/Cartslice"

const Product = () => {
    const {data, status} =  useSelector((store) => store.products)
    
    const dispatch =  useDispatch()
    
    const {add} =  cartSlice.actions
    
    useEffect(() => {
        dispatch(fetchproduct())
    }, [])

    if(status === "LOADING"){
        return (<h2 className="text-blue-500">The operation is in progress. Please wait.</h2>)
    }

    else if (status === "ERROR"){
        return (<h1 className="text-red-500">The operation encountered an error. Please try again.</h1>)
    }
    return (
        <div className="flex">
            <div className="flex  flex-wrap gap-1 items-center justify-center">
                {data.map((item) => (
                  
                    <div key = {item.id} className="flex flex-col justify-center items-center gap-2 w-[400px] border-2 rounded-2xl border-gray-500 h-[400px]" >
                    
                        <div className="w-40">
                            <img src = {item.image} className="w-full"/>
                        </div>
                    
                        <p className="text-white">{item.title}</p>
                    
                        <p className="text-blue-300">price: {item.price}$</p>

                        <button 
                            onClick={() => {dispatch(add(item))}}
                            className="text-white"
                        >
                            Add to cart
                        </button>
                    </div>
                ))}
                </div>
        </div>
    )
}
export default Product