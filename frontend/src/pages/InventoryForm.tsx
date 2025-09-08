import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface InventoryFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const InventoryForm: React.FC<InventoryFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [itemName, setItemName] = useState(initialData?.item_name || '');
    const [products, setProducts] = useState<any[]>([]);
    const [showProductForm, setShowProductForm] = useState(false);
    const [quantity, setQuantity] = useState(initialData?.quantity || 0);
    const [unit, setUnit] = useState(initialData?.unit || 'pcs');
    const [location, setLocation] = useState(initialData?.location || '');

    useEffect(() => {
        setItemName(initialData?.item_name || '');
        setQuantity(initialData?.quantity || 0);
        setUnit(initialData?.unit || '');
        setLocation(initialData?.location || '');
    }, [initialData]);

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}/products/`).then(res => setProducts(res.data));
    }, [showProductForm]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ item_name: itemName, quantity, unit, location });
    };

    return (
        <>
            {/* Modal for Product Form */}
            {showProductForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-xl shadow-xl p-8 max-w-lg w-full animate-fade-in relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl font-bold"
                            onClick={() => setShowProductForm(false)}
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        <h3 className="text-lg font-bold text-blue-700 mb-2 text-center">Add New Product</h3>
                        {React.createElement(require('./ProductForm').default, {
                            onSubmit: (data: any) => {
                                axios.post(`${process.env.REACT_APP_API_URL}/products/`, data).then(res => {
                                    setProducts((prev: any[]) => [...prev, res.data]);
                                    setItemName(res.data.name);
                                    setShowProductForm(false);
                                });
                            },
                            onCancel: () => setShowProductForm(false)
                        })}
                    </div>
                </div>
            )}
            <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Inventory Item</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Item Name</label>
                        <div className="flex gap-2">
                            <select
                                className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                                value={itemName}
                                onChange={e => setItemName(e.target.value)}
                                required
                            >
                                <option value="">Select product...</option>
                                {products.map((p: any) => (
                                    <option key={p.id} value={p.name}>{p.name} {p.sku ? `(${p.sku})` : ''}</option>
                                ))}
                            </select>
                            <button
                                type="button"
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded shadow"
                                onClick={() => setShowProductForm(true)}
                            >
                                + New
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Quantity</label>
                        <input type="number" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Unit</label>
                        <select
                            className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                            value={unit}
                            onChange={e => setUnit(e.target.value)}
                            required
                        >
                            <option value="pcs">pcs (pieces)</option>
                            <option value="kg">kg (kilograms)</option>
                            <option value="g">g (grams)</option>
                            <option value="lb">lb (pounds)</option>
                            <option value="oz">oz (ounces)</option>
                            <option value="m">m (meters)</option>
                            <option value="cm">cm (centimeters)</option>
                            <option value="mm">mm (millimeters)</option>
                            <option value="l">l (liters)</option>
                            <option value="ml">ml (milliliters)</option>
                            <option value="box">box</option>
                            <option value="set">set</option>
                            <option value="roll">roll</option>
                            <option value="sheet">sheet</option>
                            <option value="other">other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Location</label>
                        <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                </div>
                <div className="flex justify-center space-x-4 pt-4">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">Save</button>
                    <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-6 py-2 rounded shadow" onClick={onCancel}>Cancel</button>
                </div>
            </form>
        </>
    );
};

export default InventoryForm;
