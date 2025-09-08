import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const InventoryDeliveryPage: React.FC = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('');
    const [reference, setReference] = useState('');
    const [note, setNote] = useState('');
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        axios.get(`${API_URL}/products/`).then(res => setProducts(res.data));
    }, []);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);
        try {
            const product = products.find(p => p.id === Number(productId));
            await axios.post(`${API_URL}/inventory-transactions/delivery`, {
                product_id: Number(productId),
                quantity: Number(quantity),
                unit: unit || product?.unit || '',
                transaction_type: 'delivery',
                reference,
                note,
            });
            setSuccess('Delivery recorded and inventory updated.');
            setProductId('');
            setQuantity('');
            setUnit('');
            setReference('');
            setNote('');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Failed to record delivery.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">Deliver Inventory Item</h2>
            {success && <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">{success}</div>}
            {error && <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Product</label>
                    <select
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={productId}
                        onChange={e => setProductId(e.target.value)}
                        required
                    >
                        <option value="">Select product...</option>
                        {products.map((p: any) => (
                            <option key={p.id} value={p.id}>{p.name} {p.sku ? `(${p.sku})` : ''}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Quantity</label>
                    <input
                        type="number"
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={quantity}
                        onChange={e => setQuantity(e.target.value)}
                        required
                        min={0.01}
                        step="any"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Unit</label>
                    <input
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={unit}
                        onChange={e => setUnit(e.target.value)}
                        placeholder="(optional, e.g. kg, pcs)"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Reference (Order #, etc.)</label>
                    <input
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={reference}
                        onChange={e => setReference(e.target.value)}
                        placeholder="(optional)"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Note</label>
                    <textarea
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={note}
                        onChange={e => setNote(e.target.value)}
                        placeholder="(optional)"
                    />
                </div>
                <div className="flex justify-center pt-2">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow"
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Deliver'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InventoryDeliveryPage;
