import { useSelector, useDispatch } from "react-redux";
import { remove } from "../store/cartSlice";
import { motion, AnimatePresence } from "motion/react";

const Cart = () => {
    const data = useSelector((state: any) => state.cart)
    const dispatch = useDispatch()

    function handleRemove(id: number) {
        dispatch(remove(id))
    }

    return (
        <div className="min-h-screen w-full p-4">
            <motion.h4
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-center mb-6"
            >
                Shopping Cart ({data.length})
            </motion.h4>

            <div className="flex flex-wrap items-stretch justify-center gap-4 px-20">
                <AnimatePresence mode="popLayout">
                    {data.map((item: any, index: number) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                                transition: { duration: 0.3 }
                            }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                            }}
                            className="flex flex-col w-80 p-4"
                        >
                            <div className="flex items-center justify-center pb-4">
                                <img className="w-20 h-30 object-contain" src={item.image} alt={item.title} />
                            </div>
                            <h5 className="font-bold text-center mb-2">{item.title}</h5>
                            <h4 className="font-semibold mb-2">{`Price $ ${item.price}`}</h4>
                            <p className="grow overflow-hidden font-thin text-sm mb-4 line-clamp-6">{item.description}</p>
                            <motion.button
                                className="w-full py-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded"
                                onClick={() => handleRemove(item.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Remove from Cart
                            </motion.button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {data.length === 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mt-10"
                >
                    <p className="text-2xl text-gray-500">Your cart is empty</p>
                </motion.div>
            )}
        </div>
    )
}

export default Cart;