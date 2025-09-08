import React, { useState, useEffect } from 'react';

interface ManufacturingFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const ManufacturingForm: React.FC<ManufacturingFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [product, setProduct] = useState(initialData?.product || '');
    const [quantity, setQuantity] = useState(initialData?.quantity || 0);
    const [status, setStatus] = useState(initialData?.status || '');
    const [startTime, setStartTime] = useState(initialData?.start_time || '');
    const [endTime, setEndTime] = useState(initialData?.end_time || '');

    useEffect(() => {
        setProduct(initialData?.product || '');
        setQuantity(initialData?.quantity || 0);
        setStatus(initialData?.status || '');
        setStartTime(initialData?.start_time || '');
        setEndTime(initialData?.end_time || '');
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ product, quantity, status, start_time: startTime, end_time: endTime });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Manufacturing Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Product</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={product} onChange={e => setProduct(e.target.value)} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Quantity</label>
                    <input type="number" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Status</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={status} onChange={e => setStatus(e.target.value)} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Start Time</label>
                    <input type="datetime-local" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={startTime} onChange={e => setStartTime(e.target.value)} />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">End Time</label>
                    <input type="datetime-local" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={endTime} onChange={e => setEndTime(e.target.value)} />
                </div>
            </div>
            <div className="flex justify-center space-x-4 pt-4">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">Save</button>
                <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-6 py-2 rounded shadow" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
};

export default ManufacturingForm;
