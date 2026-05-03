import { useParams } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { CartContext } from '../context/CartContext';


export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

 useEffect(() => {
  fetch(`https://dzshop-backend1.onrender.com/api/products/${id}`)
    .then(res => res.json())
    .then(data => setProduct(data));
}, [id]);

  if (!product) return <div className="p-8 text-center">Loading...</div>;
<img
  src={product.image}
  alt={product.title}
  className="w-full h-60 object-cover rounded-lg"
/>
  return (
    <div className="max-w-5xl mx-auto p-8 bg-white dark:bg-gray-800 mt-10 rounded-xl shadow-xl flex flex-col md:flex-row gap-10">
      <div className="w-full md:w-1/2 flex justify-center">
        <img src={product.image} alt={product.title} className="h-96 object-cover rounded-lg shadow-md" />
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-4">{product.title}</h2>
        <p className="text-gray-500 capitalize mb-2">{product.category}</p>
        <p className="text-green-600 text-4xl font-bold mb-6">${product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="bg-green-600 text-white py-3 px-8 rounded-full font-bold text-lg hover:bg-green-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}