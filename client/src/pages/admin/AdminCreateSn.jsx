import { Plus, Package, Truck, Save, Trash2, X } from "lucide-react";
import { useJobForm } from "../../hooks/useJobForm.js"; // ระบุนามสกุล .js

export default function AdminCreateSn() {
  const {
    formData,
    handleHeaderChange,
    addOrder,
    updateOrder,
    removeOrder,
    addModel,
    updateModel,
    removeModel,
    handleSubmit,
  } = useJobForm();

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-12 px-4 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              New Shipping Note
            </h1>
            <p className="text-gray-400 mt-1 text-sm font-medium">
              Create and manage your shipment details
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Info Card */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-500" /> Main Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  SN Number
                </label>
                <input
                  required
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3.5 text-gray-700 font-bold focus:ring-0 focus:outline-none focus:bg-white focus:shadow-md transition-all placeholder:text-gray-300"
                  value={formData.snNumber}
                  onChange={(e) => handleHeaderChange("snNumber", e.target.value)}
                />
              </div>
              <div className="group">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Price
                </label>
                <input
                  type="number"
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3.5 text-gray-700 font-bold focus:ring-0 focus:outline-none focus:bg-white focus:shadow-md transition-all placeholder:text-gray-300"
                  value={formData.jobPrice || ""}
                  onChange={(e) => handleHeaderChange("jobPrice", Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Delivery Orders Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-bold text-gray-800">Delivery Orders</h2>
              <button
                type="button"
                onClick={addOrder}
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 rounded-full shadow-md hover:shadow-lg hover:bg-blue-50 transition-all font-semibold text-sm"
              >
                <Plus className="w-4 h-4" /> Add Order
              </button>
            </div>

            {formData.deliveryOrders.map((order, doIdx) => (
              <div
                key={doIdx}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group/card relative"
              >
                {formData.deliveryOrders.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeOrder(doIdx)}
                    className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover/card:opacity-100"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}

                <div className="flex flex-col md:flex-row gap-6 mb-6 pb-6 border-b border-gray-100 pr-10">
                  <div className="flex-1">
                    <input
                      className="w-full text-lg font-bold text-gray-800 border-none p-0 focus:ring-0 focus:outline-none bg-transparent placeholder:text-gray-300 focus:text-blue-600 transition-all"
                      placeholder="DO Number"
                      value={order.doNumber}
                      onChange={(e) => updateOrder(doIdx, "doNumber", e.target.value)}
                    />
                    <span className="text-xs text-gray-400 mt-1 block">DO Number</span>
                  </div>
                  <div className="flex-1">
                    <input
                      className="w-full text-lg font-bold text-gray-800 border-none p-0 focus:ring-0 focus:outline-none bg-transparent placeholder:text-gray-300 focus:text-blue-600 transition-all"
                      placeholder="Brand"
                      value={order.brand}
                      onChange={(e) => updateOrder(doIdx, "brand", e.target.value)}
                    />
                    <span className="text-xs text-gray-400 mt-1 block">Brand</span>
                  </div>
                </div>

                {/* Models List */}
                <div className="bg-gray-50/50 rounded-2xl p-4 space-y-3">
                  {order.models.map((model, modIdx) => (
                    <div
                      key={modIdx}
                      className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-gray-100 group/row"
                    >
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex-1">
                        <input
                          placeholder="Model Name"
                          className="w-full text-md font-medium text-gray-700 border-none p-0 focus:ring-0 focus:outline-none bg-transparent focus:text-blue-600 transition-colors"
                          value={model.modelName}
                          onChange={(e) => updateModel(doIdx, modIdx, "modelName", e.target.value)}
                        />
                      </div>
                      <div className="w-20 border-l border-gray-100 pl-3">
                        <input
                          type="number"
                          placeholder="Qty"
                          className="w-full text-sm font-bold text-gray-900 border-none p-0 focus:ring-0 focus:outline-none bg-transparent text-right focus:text-blue-600 transition-colors"
                          value={model.quantity}
                          onChange={(e) => updateModel(doIdx, modIdx, "quantity", Number(e.target.value))}
                        />
                      </div>
                      {order.models.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeModel(doIdx, modIdx)}
                          className="p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover/row:opacity-100"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addModel(doIdx)}
                    className="w-full py-3 mt-2 rounded-xl border-2 border-dashed border-gray-200 text-sm font-bold text-gray-400 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Item
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="fixed bottom-8 right-8 z-10">
            <button
              type="submit"
              className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 font-bold text-lg"
            >
              <Save className="w-5 h-5" /> Save Job
            </button>
          </div>
          <div className="h-20"></div>
        </form>
      </div>
    </div>
  );
}