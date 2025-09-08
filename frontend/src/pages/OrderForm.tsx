import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface OrderFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const API_URL = process.env.REACT_APP_API_URL;

const OrderForm: React.FC<OrderFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [customerId, setCustomerId] = useState(initialData?.customer_id || '');
    const [product, setProduct] = useState(initialData?.product || '');
    const [products, setProducts] = useState<any[]>([]);
    const [showProductForm, setShowProductForm] = useState(false);
    const [quantity, setQuantity] = useState(initialData?.quantity || 1);
    const [price, setPrice] = useState(initialData?.price || 0);
    const [status, setStatus] = useState(initialData?.status || 'Pending');
    const [orderDate, setOrderDate] = useState(initialData?.order_date ? initialData.order_date.substring(0, 16) : '');
    const [customers, setCustomers] = useState<any[]>([]);
    const [showCustomerForm, setShowCustomerForm] = useState(false);

    useEffect(() => {
        setCustomerId(initialData?.customer_id || '');
        setProduct(initialData?.product || '');
        setQuantity(initialData?.quantity || 1);
        setPrice(initialData?.price || 0);
        setStatus(initialData?.status || 'Pending');
        setOrderDate(initialData?.order_date ? initialData.order_date.substring(0, 16) : '');
    }, [initialData]);

    useEffect(() => {
        axios.get(`${API_URL}/customers/`).then(res => setCustomers(res.data));
    }, [showCustomerForm]);

    useEffect(() => {
        axios.get(`${API_URL}/products/`).then(res => setProducts(res.data));
    }, [showProductForm]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            customer_id: Number(customerId),
            product,
            quantity: Number(quantity),
            price: Number(price),
            status,
            order_date: orderDate ? new Date(orderDate).toISOString() : null,
        });
    };

    return (
        <>
            {showCustomerForm ? (
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-blue-700 mb-2 text-center">Add New Customer</h2>
                    {React.createElement(require('./CustomerForm').default, {
                        onSubmit: (data: any) => {
                            axios.post(`${API_URL}/customers/`, data).then(res => {
                                setCustomers((prev: any[]) => [...prev, res.data]);
                                setCustomerId(res.data.id);
                                setShowCustomerForm(false);
                            });
                        },
                        onCancel: () => setShowCustomerForm(false)
                    })}
                </div>
            ) : showProductForm ? (
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-blue-700 mb-2 text-center">Add New Product</h2>
                    {React.createElement(require('./ProductForm').default, {
                        onSubmit: (data: any) => {
                            axios.post(`${API_URL}/products/`, data).then(res => {
                                setProducts((prev: any[]) => [...prev, res.data]);
                                setProduct(res.data.name);
                                setShowProductForm(false);
                            });
                        },
                        onCancel: () => setShowProductForm(false)
                    })}
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
                    <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Order Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Customer</label>
                            <div className="flex gap-2">
                                <select
                                    className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                                    value={customerId}
                                    onChange={e => setCustomerId(e.target.value)}
                                    required
                                >
                                    <option value="">Select customer...</option>
                                    {customers.map((c: any) => (
                                        <option key={c.id} value={c.id}>{c.name} {c.phone ? `(${c.phone})` : ''}</option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded shadow"
                                    onClick={() => setShowCustomerForm(true)}
                                >
                                    + New
                                </button>
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Product</label>
                            <div className="flex gap-2">
                                <select
                                    className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                                    value={product}
                                    onChange={e => setProduct(e.target.value)}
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
                            <label className="block text-gray-700 font-semibold mb-1">Price</label>
                            <input type="number" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={price} onChange={e => setPrice(Number(e.target.value))} required />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Status</label>
                            <select className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={status} onChange={e => setStatus(e.target.value)}>
                                <option value="Pending">Pending</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-1">Order Date</label>
                            <input type="datetime-local" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={orderDate} onChange={e => setOrderDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex justify-center space-x-4 pt-4">
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">Save</button>
                        <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-6 py-2 rounded shadow" onClick={onCancel}>Cancel</button>
                    </div>
                </form>
            )}
        </>
    );
};

export default OrderForm;
