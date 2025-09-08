import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const DeliveryHistoryPage: React.FC = () => {
    const [deliveries, setDeliveries] = useState<any[]>([]);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [pageSize] = useState(20);
    const [search, setSearch] = useState('');
    const [filterProduct, setFilterProduct] = useState('');

    useEffect(() => {
        axios.get(`${API_URL}/products/`).then(res => setProducts(res.data));
    }, []);

    useEffect(() => {
        setLoading(true);
        axios.get(`${API_URL}/inventory-transactions/`).then(res => {
            setDeliveries(res.data.filter((d: any) => d.transaction_type === 'delivery'));
            setLoading(false);
        }).catch(() => {
            setError('Failed to fetch deliveries');
            setLoading(false);
        });
    }, []);

    const filtered = deliveries.filter(d => {
        const prod = products.find((p: any) => p.id === d.product_id);
        const prodName = prod ? prod.name.toLowerCase() : '';
        return (
            (!filterProduct || d.product_id === Number(filterProduct)) &&
            (!search || prodName.includes(search.toLowerCase()) || (d.reference || '').toLowerCase().includes(search.toLowerCase()))
        );
    });
    const totalPages = Math.ceil(filtered.length / pageSize);
    const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <h2 className="text-2xl font-bold text-blue-700">Delivery History</h2>
                <div className="flex gap-2">
                    <input
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        placeholder="Search by product or reference..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(1); }}
                    />
                    <select
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        value={filterProduct}
                        onChange={e => { setFilterProduct(e.target.value); setPage(1); }}
                    >
                        <option value="">All Products</option>
                        {products.map((p: any) => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            {loading ? <p>Loading...</p> : error ? <p className="text-red-500">{error}</p> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200 rounded">
                        <thead>
                            <tr>
                                <th className="px-2 py-1 border-b text-left">Date</th>
                                <th className="px-2 py-1 border-b text-left">Product</th>
                                <th className="px-2 py-1 border-b text-left">Qty</th>
                                <th className="px-2 py-1 border-b text-left">Unit</th>
                                <th className="px-2 py-1 border-b text-left">Reference</th>
                                <th className="px-2 py-1 border-b text-left">Note</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.map((d: any) => {
                                const prod = products.find((p: any) => p.id === d.product_id);
                                return (
                                    <tr key={d.id} className="border-b">
                                        <td className="px-2 py-1 text-xs">{new Date(d.timestamp).toLocaleString()}</td>
                                        <td className="px-2 py-1">{prod ? prod.name : d.product_id}</td>
                                        <td className="px-2 py-1">{d.quantity}</td>
                                        <td className="px-2 py-1">{d.unit}</td>
                                        <td className="px-2 py-1">{d.reference}</td>
                                        <td className="px-2 py-1">{d.note}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
            <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-600">Page {page} of {totalPages || 1}</span>
                <div className="space-x-2">
                    <button
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-800"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >Prev</button>
                    <button
                        className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-800"
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages || totalPages === 0}
                    >Next</button>
                </div>
            </div>
        </div>
    );
};

export default DeliveryHistoryPage;
