import React, { useState, useEffect } from 'react';

interface ProductFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [name, setName] = useState(initialData?.name || '');
    const [sku, setSku] = useState(initialData?.sku || '');
    const [price, setPrice] = useState(initialData?.price || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [composition, setComposition] = useState(initialData?.composition || '');
    const [weight, setWeight] = useState(initialData?.weight || '');
    const [weightUnit, setWeightUnit] = useState(initialData?.weight_unit || 'kg');
    const [category, setCategory] = useState(initialData?.category || 'finished');
    const [unit, setUnit] = useState(initialData?.unit || 'pcs');

    useEffect(() => {
        setName(initialData?.name || '');
        setSku(initialData?.sku || '');
        setPrice(initialData?.price || '');
        setDescription(initialData?.description || '');
        setComposition(initialData?.composition || '');
        setWeight(initialData?.weight || '');
        setWeightUnit(initialData?.weight_unit || 'kg');
        setCategory(initialData?.category || 'finished');
        setUnit(initialData?.unit || 'pcs');
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            name,
            sku: sku.trim() === '' ? null : sku,
            price: price ? Number(price) : undefined,
            description,
            composition,
            weight: weight ? Number(weight) : undefined,
            weight_unit: weightUnit,
            category,
            unit,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Product Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <label className="block text-gray-700 font-semibold mb-1">Category</label>
                    <select
                        className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        required
                    >
                        <option value="finished">Finished Product</option>
                        <option value="raw">Raw Material</option>
                        <option value="consumable">Consumable</option>
                        <option value="packaging">Packaging</option>
                        <option value="spare">Spare Part</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Name</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">SKU</label>
                    <input className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={sku} onChange={e => setSku(e.target.value)} />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Price</label>
                    <input type="number" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={price} onChange={e => setPrice(e.target.value)} />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-1">Description</label>
                    <textarea className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={description} onChange={e => setDescription(e.target.value)} />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Weight</label>
                    <div className="flex gap-2">
                        <input type="number" className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={weight} onChange={e => setWeight(e.target.value)} step="any" />
                        <select className="border border-gray-300 rounded px-2 py-2 focus:ring-2 focus:ring-blue-400" value={weightUnit} onChange={e => setWeightUnit(e.target.value)}>
                            <option value="kg">kg</option>
                            <option value="g">g</option>
                            <option value="lb">lb</option>
                            <option value="oz">oz</option>
                            <option value="ton">ton</option>
                        </select>
                    </div>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-1">Composition</label>
                    <textarea className="border border-gray-300 rounded px-3 py-2 w-full focus:ring-2 focus:ring-blue-400" value={composition} onChange={e => setComposition(e.target.value)} />
                </div>
            </div>
            <div className="flex justify-center space-x-4 pt-4">
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">Save</button>
                <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-6 py-2 rounded shadow" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
};

export default ProductForm;
