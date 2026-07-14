import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Edit2, Download, Upload, X, AlertCircle, Check } from 'lucide-react';

export interface PriceProduct {
  id: string;
  name: string;
  category: string;
  lastUpdated: string;
  unit: string;
  currentPrice: number;
  status: 'active' | 'unlisted';
}

const initialProducts: PriceProduct[] = [
  { id: '1', name: 'Potatoes (Maris Piper)', category: 'Onions & Potatoes', lastUpdated: '05 Feb, 2025', unit: 'Kg', currentPrice: 22.00, status: 'active' },
  { id: '2', name: 'Carrots (Washed)', category: 'Onions & Potatoes', lastUpdated: '11 Feb, 2025', unit: 'Bag', currentPrice: 21.99, status: 'unlisted' },
  { id: '3', name: 'Potatoes (Peeled)', category: 'Carrots & Parsnips', lastUpdated: '14 Feb, 2025', unit: 'Kg', currentPrice: 34.99, status: 'active' },
  { id: '4', name: 'Broccoli (Fresh)', category: 'Tomatoes & Eggplants', lastUpdated: '14 Feb, 2025', unit: 'Kg', currentPrice: 29.99, status: 'unlisted' },
  { id: '5', name: 'Spinach (Organic)', category: 'Bell Peppers & Zucchini', lastUpdated: '15 Feb, 2025', unit: 'Bag', currentPrice: 49.99, status: 'active' },
  { id: '6', name: 'Tomatoes (Ripe)', category: 'Spinach & Kale', lastUpdated: '16 Feb, 2025', unit: 'Bag', currentPrice: 12.99, status: 'active' },
  { id: '7', name: 'Cucumbers (Sliced)', category: 'Garlic & Shallots', lastUpdated: '17 Feb, 2025', unit: 'Kg', currentPrice: 24.99, status: 'active' },
  { id: '8', name: 'Bell Peppers (Chopped)', category: 'Mushrooms & Broccoli', lastUpdated: '18 Feb, 2025', unit: 'Kg', currentPrice: 44.99, status: 'unlisted' },
  { id: '9', name: 'Zucchini (Grated)', category: 'Cucumbers & Radishes', lastUpdated: '19 Feb, 2025', unit: 'Bag', currentPrice: 52.99, status: 'active' },
  { id: '10', name: 'Onions (Diced)', category: 'Lettuce & Arugula', lastUpdated: '20 Feb, 2025', unit: 'Kg', currentPrice: 15.99, status: 'active' }
];

export const ManagePrices: React.FC = () => {
  const [products, setProducts] = useState<PriceProduct[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(3); // Match figma showing '3' selected
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedPrices, setEditedPrices] = useState<{ [key: string]: { price: string; unit: string; status: 'active' | 'unlisted' } }>({});

  // Add Product Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Onions & Potatoes');
  const [formUnit, setFormUnit] = useState('Kg');
  const [formPrice, setFormPrice] = useState('');
  const [formStatus, setFormStatus] = useState<'active' | 'unlisted'>('active');

  // Filter products by search
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products;
    const term = searchTerm.toLowerCase();
    return products.filter(
      p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
    );
  }, [products, searchTerm]);

  // Handle Edit Price Click
  const handleToggleEditMode = () => {
    if (!isEditMode) {
      // Initialize edit form values
      const initialEdits: typeof editedPrices = {};
      products.forEach(p => {
        initialEdits[p.id] = {
          price: p.currentPrice.toFixed(2),
          unit: p.unit,
          status: p.status
        };
      });
      setEditedPrices(initialEdits);
    }
    setIsEditMode(!isEditMode);
  };

  // Handle Field Edit Change
  const handleEditFieldChange = (id: string, field: 'price' | 'unit' | 'status', value: string) => {
    setEditedPrices(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  // Save Edits
  const handleSaveEdits = () => {
    setProducts(prevProducts => 
      prevProducts.map(p => {
        const edit = editedPrices[p.id];
        if (!edit) return p;
        return {
          ...p,
          currentPrice: parseFloat(edit.price) || p.currentPrice,
          unit: edit.unit,
          status: edit.status,
          lastUpdated: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      })
    );
    setIsEditMode(false);
  };

  // Add Product Submit
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const newProduct: PriceProduct = {
      id: Date.now().toString(),
      name: formName,
      category: formCategory,
      lastUpdated: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      unit: formUnit,
      currentPrice: parseFloat(formPrice) || 0,
      status: formStatus
    };

    setProducts(prev => [newProduct, ...prev]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Title Header */}
      <div>
        <h1 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Price List
        </h1>
        <p className="text-[#64748B] text-[16px] font-normal leading-[24px] font-cormorant mt-1.5">
          Manage your product catalogue and pricing.
        </p>
      </div>

      {/* Main card panel */}
      <div className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
        
        {/* Controls Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-[#F4F4F4] rounded-xl text-sm outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green w-full sm:w-[260px] transition bg-[#F9FAFB] placeholder:text-[#9CA3AF] text-neutral-dark font-medium"
            />
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {isEditMode ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  onClick={() => setIsEditMode(false)}
                  className="border border-[#E5E7EB] hover:bg-gray-50 text-neutral-dark text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  onClick={handleSaveEdits}
                  className="bg-forest-green hover:bg-forest-green-hover text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Prices</span>
                </motion.button>
              </>
            ) : (
              <>
                {/* Template Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Template</span>
                </motion.button>

                {/* Bulk Upload Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  className="bg-forest-green hover:bg-forest-green-hover text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Bulk upload</span>
                </motion.button>

                {/* Edit Price Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  onClick={handleToggleEditMode}
                  className="border border-neutral-gray text-[#4B5563] hover:bg-gray-50 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Price</span>
                </motion.button>
              </>
            )}
          </div>
        </div>

        {/* Table layout */}
        <div className="w-full">
          {filteredProducts.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#F4F4F4]">
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[30%]">Product Name</th>
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[20%]">Category</th>
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[15%]">Last Updated</th>
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[12%]">Unit</th>
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[13%]">Current Price (£)</th>
                      <th className="text-xs font-semibold text-neutral-gray uppercase tracking-wider pb-4 w-[10%]">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((product) => {
                        const edit = editedPrices[product.id];
                        return (
                          <motion.tr
                            key={product.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                            className="border-b border-[#F4F4F4] hover:bg-[#FAFBF9]/40 transition duration-150"
                          >
                            {/* Product Name */}
                            <td className="py-4 font-bold text-neutral-dark text-sm sm:text-base">
                              {product.name}
                            </td>

                            {/* Category */}
                            <td className="py-4 font-medium text-xs sm:text-sm text-[#4B5563]">
                              {product.category}
                            </td>

                            {/* Last Updated */}
                            <td className="py-4 font-medium text-xs sm:text-sm text-neutral-gray">
                              {product.lastUpdated}
                            </td>

                            {/* Unit */}
                            <td className="py-4 font-medium text-xs sm:text-sm text-neutral-gray">
                              {isEditMode && edit ? (
                                <select
                                  value={edit.unit}
                                  onChange={(e) => handleEditFieldChange(product.id, 'unit', e.target.value)}
                                  className="border border-[#E5E7EB] rounded-lg px-2 py-1 outline-none text-xs bg-[#F9FAFB] focus:border-forest-green"
                                >
                                  <option value="Kg">Kg</option>
                                  <option value="Bag">Bag</option>
                                  <option value="Unit">Unit</option>
                                </select>
                              ) : (
                                product.unit
                              )}
                            </td>

                            {/* Current Price */}
                            <td className="py-4 font-bold text-neutral-dark text-sm">
                              {isEditMode && edit ? (
                                <div className="flex items-center gap-1">
                                  <span>£</span>
                                  <input
                                    type="text"
                                    value={edit.price}
                                    onChange={(e) => handleEditFieldChange(product.id, 'price', e.target.value)}
                                    className="border border-[#E5E7EB] rounded-lg px-2 py-1 outline-none text-xs w-20 bg-[#F9FAFB] focus:border-forest-green text-right font-bold"
                                  />
                                </div>
                              ) : (
                                `£${product.currentPrice.toFixed(2)}`
                              )}
                            </td>

                            {/* Status */}
                            <td className="py-4">
                              {isEditMode && edit ? (
                                <select
                                  value={edit.status}
                                  onChange={(e) => handleEditFieldChange(product.id, 'status', e.target.value)}
                                  className="border border-[#E5E7EB] rounded-lg px-2 py-1 outline-none text-xs bg-[#F9FAFB] focus:border-forest-green font-semibold"
                                >
                                  <option value="active">Active</option>
                                  <option value="unlisted">Unlisted</option>
                                </select>
                              ) : (
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold select-none capitalize ${
                                  product.status === 'active'
                                    ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                                    : 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
                                }`}>
                                  {product.status}
                                </span>
                              )}
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-[#F4F4F4] rounded-[12px] text-center bg-[#FAFBF9]/10">
              <AlertCircle className="w-8 h-8 text-neutral-gray mb-2.5" />
              <p className="text-neutral-gray font-medium">No products found matching your search.</p>
            </div>
          )}
        </div>

        {/* Footer actions row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          
          {/* Add New Products button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={() => setIsAddModalOpen(true)}
            className="bg-forest-green hover:bg-forest-green-hover text-white text-xs font-semibold px-4 py-2.5 rounded-[12px] flex items-center gap-1.5 shadow-sm cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Products</span>
          </motion.button>

          {/* Pagination */}
          <div className="flex items-center gap-2">
            {/* Prev Arrow */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="w-9 h-9 rounded-full border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 flex items-center justify-center text-[#4B5563] cursor-pointer"
            >
              <span className="text-sm font-medium">‹</span>
            </motion.button>

            {/* Pages */}
            {[1, 2, 3, 4].map((page) => {
              const isActive = currentPage === page;
              return (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-full text-xs font-semibold transition cursor-pointer flex items-center justify-center ${
                    isActive
                      ? 'bg-forest-green text-white shadow-sm'
                      : 'border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 text-[#4B5563]'
                  }`}
                >
                  {page}
                </motion.button>
              );
            })}

            {/* Next Arrow */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 4))}
              className="w-9 h-9 rounded-full border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 flex items-center justify-center text-[#4B5563] cursor-pointer"
            >
              <span className="text-sm font-medium">›</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Add New Product Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="relative w-full max-w-md bg-white rounded-[24px] p-6 sm:p-8 flex flex-col gap-6 shadow-2xl z-10 border border-[#F4F4F4]"
            >
              <div className="flex items-center justify-between border-b border-[#F4F4F4] pb-4">
                <h3 className="text-xl font-bold font-cormorant text-neutral-dark tracking-tight">
                  Add New Product
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              <form onSubmit={handleAddProductSubmit} className="flex flex-col gap-4 text-left">
                {/* Product Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Product Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Potatoes (Maris Piper)"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="border border-[#F4F4F4] rounded-xl px-4 py-2 text-sm bg-[#F9FAFB] focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none text-neutral-dark font-medium"
                  />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="border border-[#F4F4F4] rounded-xl px-4 py-2 text-sm bg-[#F9FAFB] focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none text-neutral-dark font-semibold cursor-pointer"
                  >
                    <option value="Onions & Potatoes">Onions & Potatoes</option>
                    <option value="Carrots & Parsnips">Carrots & Parsnips</option>
                    <option value="Tomatoes & Eggplants">Tomatoes & Eggplants</option>
                    <option value="Bell Peppers & Zucchini">Bell Peppers & Zucchini</option>
                    <option value="Spinach & Kale">Spinach & Kale</option>
                    <option value="Garlic & Shallots">Garlic & Shallots</option>
                    <option value="Mushrooms & Broccoli">Mushrooms & Broccoli</option>
                    <option value="Cucumbers & Radishes">Cucumbers & Radishes</option>
                    <option value="Lettuce & Arugula">Lettuce & Arugula</option>
                  </select>
                </div>

                {/* Price & Unit Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Price (£)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="e.g. 22.00"
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      className="border border-[#F4F4F4] rounded-xl px-4 py-2 text-sm bg-[#F9FAFB] focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none text-neutral-dark font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Unit</label>
                    <select
                      value={formUnit}
                      onChange={(e) => setFormUnit(e.target.value)}
                      className="border border-[#F4F4F4] rounded-xl px-4 py-2 text-sm bg-[#F9FAFB] focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none text-neutral-dark font-semibold cursor-pointer"
                    >
                      <option value="Kg">Kg</option>
                      <option value="Bag">Bag</option>
                      <option value="Unit">Unit</option>
                    </select>
                  </div>
                </div>

                {/* Status */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-neutral-dark uppercase tracking-wider">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'active' | 'unlisted')}
                    className="border border-[#F4F4F4] rounded-xl px-4 py-2 text-sm bg-[#F9FAFB] focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none text-neutral-dark font-semibold cursor-pointer"
                  >
                    <option value="active">Active</option>
                    <option value="unlisted">Unlisted</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    onClick={() => setIsAddModalOpen(false)}
                    className="border border-[#E5E7EB] hover:bg-gray-50 text-neutral-dark text-sm font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    className="bg-forest-green hover:bg-forest-green-hover text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer"
                  >
                    Add Product
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
