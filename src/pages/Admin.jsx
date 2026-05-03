import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (localStorage.getItem('role') !== 'admin') {
      navigate('/login');
    }

    fetch("https://dzshop-backend1.onrender.com/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [navigate]);

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    alert(`Product ${id} deleted!`);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="bg-gray-800 shadow-md rounded-lg overflow-x-auto">
        <table className="w-full min-w-[600px] text-left border-collapse">
          <thead className="bg-gray-700">
            <tr>
              <th className="p-4 border-b border-gray-600">ID</th>
              <th className="p-4 border-b border-gray-600">Image</th>
              <th className="p-4 border-b border-gray-600">Title</th>
              <th className="p-4 border-b border-gray-600">Price</th>
              <th className="p-4 border-b border-gray-600 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-gray-600 hover:bg-gray-700 transition-colors">
                <td className="p-4">{p.id}</td>
                <td className="p-4">
                  <img src={p.image} className="h-10 w-10 object-contain" />
                </td>
                <td className="p-4 text-sm truncate max-w-xs">{p.title}</td>
                <td className="p-4 text-orange-400 font-bold">${p.price}</td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}