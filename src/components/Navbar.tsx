import { Link } from "react-router-dom"
import { useSelector } from "react-redux"

export const Navbar = () => {
    const items = useSelector((state: any) => state.cart)
    return (
        <div className="flex gap-4 p-4 justify-self-end mx-2">
            <Link className="bg-gray-500 px-4 py-1 hover:bg-gray-700 rounded-md" to="/cart"> Cart </Link >
            <Link className="bg-gray-500 px-4 py-1 hover:bg-gray-700 rounded-md" to="/product"> Product </Link >
            <h4 className=" px-4 py-1 rounded-md font-bold" >Cart item : <span className=" px-2 py-1 rounded-md"> {items.length}</span></h4>

        </div>
    )
}