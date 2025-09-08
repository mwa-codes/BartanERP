import React, { useEffect, useState } from 'react';
import axios from 'axios';
import InventoryForm from './InventoryForm';

const API_URL = process.env.REACT_APP_API_URL;


const InventoryPage: React.FC = () => {
    const [inventory, setInventory] = useState<any[]>([]);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [undoData, setUndoData] = useState<{ item: any, timeout: NodeJS.Timeout | null } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState<any | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

    const fetchInventory = () => {
        setLoading(true);
        axios.get(`${API_URL}/inventory/`)
            .then(res => {
                setInventory(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Failed to fetch inventory');
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchInventory();
    }, []);

    const handleCreate = () => {
        setEditItem(null);
        setShowForm(true);
    };

    const handleEdit = (item: any) => {
        setEditItem(item);
        setShowForm(true);
    };

    const handleDelete = (id: number) => {
        setConfirmDeleteId(id);
    };

    const confirmDelete = (id: number) => {
        setDeletingId(id);
        const itemToDelete = inventory.find((i) => i.id === id);
        axios.delete(`${API_URL}/inventory/${id}`)
            .then(() => {
                setInventory((prev) => prev.filter((i) => i.id !== id));
                const timeout = setTimeout(() => {
                    setUndoData(null);
                }, 5000);
                setUndoData({ item: itemToDelete, timeout });
                setTimeout(() => setDeletingId(null), 600);
            });
        setConfirmDeleteId(null);
    };

    const handleUndo = () => {
        if (undoData && undoData.item) {
            const { id, ...rest } = undoData.item;
            axios.post(`${API_URL}/inventory/`, rest)
                .then((res) => {
                    setInventory((prev) => [res.data, ...prev]);
                });
            if (undoData.timeout) clearTimeout(undoData.timeout);
            setUndoData(null);
        }
    };

    const handleFormSubmit = (data: any) => {
        if (editItem) {
            axios.put(`${API_URL}/inventory/${editItem.id}`, data)
                .then(() => {
                    setShowForm(false);
                    fetchInventory();
                });
        } else {
            axios.post(`${API_URL}/inventory/`, data)
                .then(() => {
                    setShowForm(false);
                    fetchInventory();
                });
        }
    };

    return (
        <div className="p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                <h1 className="text-3xl font-extrabold text-blue-800 tracking-tight">Inventory Management</h1>
                <button
                    className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-6 py-2 rounded-lg shadow-lg transition-all duration-200 text-lg flex items-center gap-2"
                    onClick={handleCreate}
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    Add Item
                </button>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {showForm && (
                <InventoryForm
                    initialData={editItem}
                    onSubmit={handleFormSubmit}
                    onCancel={() => setShowForm(false)}
                />
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {inventory.map((item) => (
                    <div
                        key={item.id}
                        className={`bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col justify-between h-full transition-all duration-500 ${deletingId === item.id ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100'}`}
                    >
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-xl font-bold text-blue-700">{item.item_name}</h3>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">ID: {item.id}</span>
                            </div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Quantity:</span> {item.quantity}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Unit:</span> {item.unit || <span className="italic text-gray-400">N/A</span>}</div>
                            <div className="text-gray-600 mb-1"><span className="font-semibold">Location:</span> {item.location || <span className="italic text-gray-400">N/A</span>}</div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                            <div className="space-x-2">
                                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded shadow" onClick={() => handleEdit(item)}>Edit</button>
                                <button
                                    className={`bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded shadow transition-all duration-300 ${deletingId === item.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    onClick={() => handleDelete(item.id)}
                                    disabled={deletingId === item.id}
                                >
                                    {deletingId === item.id ? (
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
                        <h2 className="text-xl font-bold mb-4 text-red-700">Delete Item?</h2>
                        <p className="mb-6 text-gray-700">Are you sure you want to delete this item? This action cannot be undone.</p>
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
                    <span>Item deleted</span>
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

export default InventoryPage;
