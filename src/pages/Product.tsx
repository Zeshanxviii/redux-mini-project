import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { add } from "../store/cartSlice";
import { motion } from "motion/react";

interface Card {
    id: number
    title: string
    price: number
    description: string
    category: string
    image: string
    rating: { count: number, rate: number }
}

const Product = () => {
    const [product, setProduct] = useState<Card[]>([])
    const [justAdded, setJustAdded] = useState<number | null>(null)
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch("https://fakestoreapi.com/products");
            const data = await res.json();
            setProduct(data);
        };
        fetchData();
    }, [])

    const handleAdd = (product: any) => {
        dispatch(add(product))
        setJustAdded(product.id)

        setTimeout(() => setJustAdded(null), 800)
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen w-full p-4"
        >
            <motion.h4
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-center mb-6"
            >
                This is Product
            </motion.h4>
            <div className="flex flex-wrap items-stretch justify-center gap-4 px-20">
                {product.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            scale: justAdded === item.id ? [1, 1.05, 1] : 1,
                        }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                        }}
                        className="flex flex-col w-80 p-4 rounded-lg"
                    >
                        <div className="flex items-center justify-center pb-4">
                            <img className="w-20 h-30 object-contain" src={item.image} alt={item.title} />
                        </div>
                        <h5 className="font-bold text-center mb-2">{item.title}</h5>
                        <h4 className="font-semibold mb-2">{`Price $ ${item.price}`}</h4>
                        <p className="grow overflow-hidden font-thin text-sm mb-4 line-clamp-6">{item.description}</p>
                        <motion.button
                            className="w-full py-2 border-2 border-amber-500 hover:bg-amber-500 hover:text-white transition-colors rounded"
                            onClick={() => handleAdd(item)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            animate={justAdded === item.id ? {
                                backgroundColor: "#10b981",
                                borderColor: "#10b981",
                                color: "#ffffff"
                            } : {}}
                        >
                            {justAdded === item.id ? " Added!" : "Add to Cart"}
                        </motion.button>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}

export default Product