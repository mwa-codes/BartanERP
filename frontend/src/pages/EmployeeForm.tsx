import React, { useState, useEffect } from 'react';

interface EmployeeFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [name, setName] = useState(initialData?.name || '');
    const [role, setRole] = useState(initialData?.role || '');
    const [email, setEmail] = useState(initialData?.email || '');
    const [phone, setPhone] = useState(initialData?.phone || '');

    useEffect(() => {
        setName(initialData?.name || '');
        setRole(initialData?.role || '');
        setEmail(initialData?.email || '');
        setPhone(initialData?.phone || '');
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            name,
            role,
            email: email.trim() === '' ? null : email,
            phone
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Employee Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Name</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Role</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={role} onChange={e => setRole(e.target.value)} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Email</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Phone</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
            </div>
            <div className="flex justify-center space-x-4 pt-4">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">Save</button>
                <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-6 py-2 rounded shadow" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
};

export default EmployeeForm;
