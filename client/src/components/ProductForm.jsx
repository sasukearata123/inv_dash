import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductForm = ({ product, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        image_url: '',
        price: '',
        description: ''
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                image_url: product.image_url,
                price: product.price,
                description: product.description
            });
        }
    }, [product]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
            if (product) {
                // Update
                const res = await axios.put(`${API_URL}/api/products/${product.id}`, formData);
                onSave(res.data);
            } else {
                // Create
                const res = await axios.post(`${API_URL}/api/products`, formData);
                onSave(res.data);
            }
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to save product');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">{product ? 'Edit Product' : 'Add Product'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input name="image_url" value={formData.image_url} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Price</label>
                        <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md p-2" required />
                    </div>
                    <div className="flex justify-end space-x-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
