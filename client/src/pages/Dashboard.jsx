import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
                const res = await axios.get(`${API_URL}/api/products`);
                setProducts(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
            await axios.delete(`${API_URL}/api/products/${id}`);
            setProducts(products.filter(p => p.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleSave = (savedProduct) => {
        if (editingProduct) {
            setProducts(products.map(p => p.id === savedProduct.id ? savedProduct : p));
        } else {
            setProducts([savedProduct, ...products]);
        }
    };

    const openAddModal = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Inventory Dashboard</h1>
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700" onClick={openAddModal}>Add Product</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                        <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover rounded mb-4" />
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <p className="text-gray-600 truncate">{product.description}</p>
                        <div className="flex justify-between items-center mt-4">
                            <span className="text-lg font-bold">${product.price}</span>
                            <span className="text-sm text-gray-500">{product.likes} Likes</span>
                        </div>
                        <div className="mt-4 flex space-x-2">
                            <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600" onClick={() => openEditModal(product)}>Edit</button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600" onClick={() => handleDelete(product.id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <ProductForm
                    product={editingProduct}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

export default Dashboard;
