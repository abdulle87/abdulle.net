
import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../constants.tsx';
import { Search, Filter, Plus, Edit2, Trash2, Download, PackageOpen, Tag, CalendarClock } from 'lucide-react';

const InventoryTable = () => {
  const [filter, setFilter] = useState('');

  const filtered = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(filter.toLowerCase()) || 
    p.sku.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Filter inventory..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2.5 bg-charcoal text-white rounded-xl font-semibold hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4 text-gold" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4 font-bold">Item Details</th>
                <th className="px-6 py-4 font-bold">Category</th>
                <th className="px-6 py-4 font-bold">Price</th>
                <th className="px-6 py-4 font-bold">Stock</th>
                <th className="px-6 py-4 font-bold">Specifications</th>
                <th className="px-6 py-4 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                        <p className="text-slate-400 text-xs mt-0.5 font-medium">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center w-fit ${
                      item.category === 'Fashion' ? 'bg-indigo-50 text-indigo-600' : 'bg-pink-50 text-pink-600'
                    }`}>
                      {item.category === 'Fashion' ? <Tag className="w-3 h-3 mr-1" /> : <PackageOpen className="w-3 h-3 mr-1" />}
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-slate-800 font-bold">${item.price}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold ${item.stock <= 5 ? 'text-rose-500' : 'text-slate-700'}`}>
                        {item.stock}
                      </span>
                      {item.stock <= 5 && (
                        <span className="text-[10px] text-rose-500 font-bold uppercase animate-pulse">Low</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-xs space-y-1">
                      {item.category === 'Fashion' ? (
                        <>
                          <p className="text-slate-500"><span className="font-bold text-slate-700">Size:</span> {item.size}</p>
                          <p className="text-slate-500"><span className="font-bold text-slate-700">Fabric:</span> {item.fabric}</p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center text-slate-500">
                             <CalendarClock className="w-3 h-3 mr-1 text-gold" />
                             <span><span className="font-bold text-slate-700">Expires:</span> {item.expiryDate}</span>
                          </div>
                          <p className="text-slate-500"><span className="font-bold text-slate-700">Batch:</span> {item.batchNumber}</p>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-gold hover:bg-gold/10">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-rose-500 hover:bg-rose-500/10">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryTable;
