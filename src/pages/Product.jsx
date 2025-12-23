import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchproduct } from "../redux/ProductSlice"

const Product = () => {
    const {data, status} =  useSelector((store) => store.products)
    const dispatch =  useDispatch()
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
        <div className="">
            {data.map((data) => (
                <div>
                    <img src = {data.image} alt="prod" />
                </div>
            ))}
        </div>
    )
}
export default Product