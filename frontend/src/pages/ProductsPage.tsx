import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductForm from './ProductForm';

const API_URL = process.env.REACT_APP_API_URL;

const ProductsPage: React.FC = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [undoData, setUndoData] = useState<{ product: any, timeout: NodeJS.Timeout | null } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [formError, setFormError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState<any | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

    const fetchProducts = () => {
        setLoading(true);
        axios.get(`${API_URL}/products/`)
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to fetch products');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleCreate = () => {
        setEditProduct(null);
        setShowForm(true);
    };

    const handleEdit = (product: any) => {
        setEditProduct(product);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        setConfirmDeleteId(id);
    };

    const confirmDelete = (id: number) => {
        setDeletingId(id);
        const productToDelete = products.find((p) => p.id === id);
        axios.delete(`${API_URL}/products/${id}`)
            .then(() => {
                setProducts((prev) => prev.filter((p) => p.id !== id));
                const timeout = setTimeout(() => {
                    setUndoData(null);
                }, 5000);
                setUndoData({ product: productToDelete, timeout });
                setTimeout(() => setDeletingId(null), 600);
            });
        setConfirmDeleteId(null);
    };

    const handleUndo = () => {
        if (undoData && undoData.product) {
            const { id, ...rest } = undoData.product;
            axios.post(`${API_URL}/products/`, rest)
                .then((res) => {
                    setProducts((prev) => [res.data, ...prev]);
                });
            if (undoData.timeout) clearTimeout(undoData.timeout);
            setUndoData(null);
        }
    };

    const handleFormSubmit = (data: any) => {
        setFormError(null);
        if (editProduct) {
            axios.put(`${API_URL}/products/${editProduct.id}`, data)
                .then(() => {
                    setShowForm(false);
                    fetchProducts();
                })
                .catch(err => {
                    const msg = err.response?.data?.detail || 'Failed to update product.';
                    setFormError(msg);
                });
        } else {
            axios.post(`${API_URL}/products/`, data)
                .then(() => {
                    setShowForm(false);
                    fetchProducts();
                })
                .catch(err => {
                    const msg = err.response?.data?.detail || 'Failed to add product.';
                    setFormError(msg);
                });
        }
    };

    // Category color map
    const categoryColors: Record<string, string> = {
        finished: 'bg-green-100 text-green-700', // now green like raw material was
        raw: 'bg-red-100 text-red-700',         // now red like spare part was
        consumable: 'bg-yellow-100 text-yellow-700',
        packaging: 'bg-purple-100 text-purple-700',
        spare: 'bg-pink-100 text-pink-700',
        other: 'bg-gray-200 text-gray-700',
    };

    // Filtered products
    const filteredProducts = categoryFilter === 'all'
        ? products
        : products.filter((p) => (p.category || 'other') === categoryFilter);

    return (
        <div className="p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <h1 className="text-3xl font-extrabold text-blue-800 tracking-tight">Product Catalog</h1>
                    <select
                        className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        <option value="finished">Finished Product</option>
                        <option value="raw">Raw Material</option>
                        <option value="consumable">Consumable</option>
                        <option value="packaging">Packaging</option>
                        <option value="spare">Spare Part</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <button
                    className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-6 py-2 rounded-lg shadow-lg transition-all duration-200 text-lg flex items-center gap-2"
                    onClick={handleCreate}
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    Add Product
                </button>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {showForm && (
                <div>
                    {formError && (
                        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative animate-fade-in" role="alert">
                            <span className="block sm:inline font-semibold">{formError}</span>
                        </div>
                    )}
                    <ProductForm
                        initialData={editProduct}
                        onSubmit={handleFormSubmit}
                        onCancel={() => { setShowForm(false); setFormError(null); }}
                    />
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className={`bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col justify-between h-full transition-all duration-500 ${deletingId === product.id ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100'}`}
                    >
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-xl font-bold text-blue-700">{product.name}</h3>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">ID: {product.id}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs font-semibold px-2 py-1 rounded ${categoryColors[product.category || 'other']}`}>{
                                    product.category === 'finished' ? 'Finished Product'
                                        : product.category === 'raw' ? 'Raw Material'
                                            : product.category === 'consumable' ? 'Consumable'
                                                : product.category === 'packaging' ? 'Packaging'
                                                    : product.category === 'spare' ? 'Spare Part'
                                                        : 'Other'
                                }</span>
                            </div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">SKU:</span> {product.sku || <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Price:</span> {product.price ?? <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Description:</span> {product.description || <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Weight:</span> {product.weight ? `${product.weight} ${product.weight_unit || 'kg'}` : <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Unit:</span> {product.unit || <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Composition:</span> {product.composition || <span className="italic text-gray-400">N/A</span>}</div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                            <div className="space-x-2">
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow" onClick={() => handleEdit(product)}>Edit</button>
                                <button
                                    className={`bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded shadow transition-all duration-300 ${deletingId === product.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    onClick={() => handleDelete(product.id)}
                                    disabled={deletingId === product.id}
                                >
                                    {deletingId === product.id ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin h-4 w-4 mr-1 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                                            Deleting...
                                        </span>
                                    ) : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Modern Delete Confirmation Modal */}
            {confirmDeleteId !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-xl shadow-xl p-8 max-w-sm w-full text-center animate-fade-in">
                        <h2 className="text-xl font-bold mb-4 text-red-700">Delete Product?</h2>
                        <p className="mb-6 text-gray-700">Are you sure you want to delete this product? This action cannot be undone.</p>
                        <div className="flex justify-center space-x-4">
                            <button
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-6 py-2 rounded"
                                onClick={() => setConfirmDeleteId(null)}
                            >
                                Cancel
                            </button>
                            <button
                                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded shadow"
                                onClick={() => confirmDelete(confirmDeleteId)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Snackbar/Toast for Undo */}
            {undoData && (
                <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-4 z-50 animate-fade-in">
                    <span>Product deleted</span>
                    <button
                        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-1 rounded"
                        onClick={handleUndo}
                    >
                        Undo
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProductsPage;
