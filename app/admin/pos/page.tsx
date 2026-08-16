'use client';

import { useState } from 'react';
import menuData from '@/data/menuData.json';
import { MenuItem } from '@/context/CartContext';
import { 
  CafeDetails, 
  BillData, 
  formatWhatsAppMessage 
} from '@/lib/generateBill';
import { 
  Printer, 
  Send, 
  Plus, 
  Minus, 
  Trash2, 
  Coffee, 
  CheckCircle2, 
  User, 
  Phone,
  Lock,
  LogOut
} from 'lucide-react';

export default function AdminPOSPage() {
  // Security PIN State
  const ADMIN_PIN = "1234"; // पछि मन लागेको PIN यहाँ फेर्न सक्नुहुन्छ
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState(false);

  // POS States
  const [menu] = useState<MenuItem[]>(menuData as MenuItem[]);
  const [posCart, setPosCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState('Dine-in');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [activeCategory, setActiveCategory] = useState('All');
  const [generatedBill, setGeneratedBill] = useState<BillData | null>(null);

  // PIN Validation
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPinInput('');
    }
  };

  // Cart Management
  const addToCart = (item: MenuItem) => {
    setPosCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setPosCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as { item: MenuItem; quantity: number }[]
    );
  };

  const subTotal = posCart.reduce((sum, i) => sum + i.item.price * i.quantity, 0);

  // Bill Generation Logic
  const handleGenerateBill = () => {
    if (posCart.length === 0) return;

    const newBill: BillData = {
      billNo: `INV-${Date.now().toString().slice(-6)}`,
      customerName: customerName || 'Walk-in Customer',
      customerPhone: customerPhone || 'N/A',
      orderType: orderType,
      items: posCart.map((i) => ({
        name: i.item.name,
        price: i.item.price,
        quantity: i.quantity,
      })),
      subTotal: subTotal,
      grandTotal: subTotal,
      date: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kathmandu' }),
      paymentMethod: paymentMethod,
    };

    setGeneratedBill(newBill);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    if (!generatedBill) return;
    const text = formatWhatsAppMessage(generatedBill);
    const targetPhone = customerPhone.replace(/\D/g, '');
    const url = targetPhone
      ? `https://wa.me/977${targetPhone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const categories = ['All', 'Coffee', 'Korean Ade', 'Bubble Tea', 'Non-Coffee Latte', 'Fresh Juice', 'Shakes & Frappes'];

  const filteredMenu = menu.filter((item) =>
    activeCategory === 'All' ? true : item.category?.toLowerCase().includes(activeCategory.toLowerCase())
  );

  // 1. PIN LOCK SCREEN (If Not Authenticated)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#2C221E] flex items-center justify-center p-4 font-sans">
        <div className="bg-white p-6 rounded-3xl max-w-sm w-full text-center space-y-5 shadow-2xl border border-amber-500/20">
          <div className="h-12 w-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg text-neutral-800 uppercase tracking-wide">{CafeDetails.name}</h2>
            <p className="text-xs text-neutral-500 mt-1">Counter Billing Access (Enter Staff PIN)</p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              className="w-full text-center text-3xl font-black border-2 border-neutral-200 focus:border-amber-500 rounded-2xl py-3 outline-none tracking-widest text-neutral-800 transition"
              autoFocus
            />

            {pinError && (
              <p className="text-xs font-bold text-red-500">गलत PIN Code! पुनः प्रयास गर्नुहोस्।</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#2C221E] hover:bg-amber-600 text-white font-extrabold py-3 rounded-2xl text-xs uppercase tracking-wider transition shadow"
            >
              Unlock POS
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. MAIN POS DASHBOARD
  return (
    <div className="min-h-screen bg-neutral-100 font-sans text-neutral-900 flex flex-col">
      {/* Header */}
      <header className="bg-[#2C221E] text-white px-6 py-4 flex items-center justify-between shadow-md print:hidden">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-amber-500 rounded-xl flex items-center justify-center text-neutral-900 font-bold">
            <Coffee className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-wide uppercase">{CafeDetails.name}</h1>
            <p className="text-xs text-amber-400">Counter POS & Billing System</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right text-xs text-neutral-300 hidden sm:block">
            <p className="font-bold text-white">TPIN/PAN: {CafeDetails.panVatNo}</p>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="p-2 bg-neutral-800 hover:bg-red-600 text-white rounded-xl transition"
            title="Lock POS"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main POS Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 max-w-[1600px] w-full mx-auto print:hidden">
        
        {/* Left Section: Menu Items Selection */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#2C221E] text-amber-400 shadow'
                    : 'bg-white text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto max-h-[calc(100vh-200px)] p-1">
            {filteredMenu.map((item) => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white p-3 rounded-2xl border border-neutral-200 hover:border-amber-500 text-left transition shadow-sm hover:shadow flex flex-col justify-between active:scale-95"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-600 block">{item.koreanName}</span>
                  <h3 className="text-xs font-bold text-neutral-800 line-clamp-1">{item.name}</h3>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-2">
                  <span className="text-xs font-black text-neutral-900">Rs. {item.price}</span>
                  <span className="h-6 w-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">+</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Section: Counter Cart */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl border border-neutral-200 p-4 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wide border-b border-neutral-200 pb-2 text-neutral-800">
              Current Order
            </h2>

            <div>
              <label className="text-[10px] font-bold text-neutral-500 block mb-1">Order Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['Dine-in', 'Takeaway', 'Delivery'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setOrderType(type)}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition ${
                      orderType === type
                        ? 'bg-[#2C221E] text-amber-400 border-[#2C221E]'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[10px] font-bold text-neutral-500 block mb-1">Customer Name</label>
                <div className="flex items-center gap-1.5 border border-neutral-200 rounded-lg px-2 py-1.5 bg-neutral-50">
                  <User className="h-3.5 w-3.5 text-neutral-400" />
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-transparent outline-none font-medium text-xs"
                    placeholder="Walk-in"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-neutral-500 block mb-1">Phone (Optional)</label>
                <div className="flex items-center gap-1.5 border border-neutral-200 rounded-lg px-2 py-1.5 bg-neutral-50">
                  <Phone className="h-3.5 w-3.5 text-neutral-400" />
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-transparent outline-none font-medium text-xs"
                    placeholder="98XXXXXXXX"
                  />
                </div>
              </div>
            </div>

            <div className="max-h-[200px] overflow-y-auto space-y-2 divide-y divide-neutral-100 border-y border-neutral-100 py-2">
              {posCart.length === 0 ? (
                <p className="text-center text-xs text-neutral-400 py-8">No items selected yet.</p>
              ) : (
                posCart.map(({ item, quantity }) => (
                  <div key={item.id} className="pt-2 flex items-center justify-between text-xs">
                    <div className="flex-1 pr-2">
                      <p className="font-bold text-neutral-800 line-clamp-1">{item.name}</p>
                      <p className="text-[10px] text-neutral-500">Rs. {item.price} x {quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, -1)} className="h-6 w-6 rounded-md bg-neutral-100 flex items-center justify-center hover:bg-neutral-200">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-bold w-4 text-center">{quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="h-6 w-6 rounded-md bg-neutral-100 flex items-center justify-center hover:bg-neutral-200">
                        <Plus className="h-3 w-3" />
                      </button>
                      <button onClick={() => updateQuantity(item.id, -quantity)} className="text-red-500 ml-1">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div>
              <label className="text-[10px] font-bold text-neutral-500 block mb-1">Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {['Cash', 'FonePay/QR', 'Card'].map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition ${
                      paymentMethod === method
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-3 mt-3 space-y-3">
            <div className="flex justify-between items-center font-black text-sm text-neutral-900">
              <span>Total Amount:</span>
              <span className="text-amber-600">Rs. {subTotal}</span>
            </div>

            <button
              onClick={handleGenerateBill}
              disabled={posCart.length === 0}
              className="w-full bg-[#2C221E] hover:bg-amber-600 disabled:bg-neutral-300 text-white py-2.5 rounded-xl text-xs font-black transition flex items-center justify-center gap-2 shadow"
            >
              <CheckCircle2 className="h-4 w-4 text-amber-400" /> Generate Bill
            </button>

            {generatedBill && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handlePrint}
                  className="bg-neutral-800 text-white py-2 rounded-lg text-xs font-bold hover:bg-black transition flex items-center justify-center gap-1.5"
                >
                  <Printer className="h-3.5 w-3.5" /> Print Bill
                </button>

                <button
                  onClick={handleSendWhatsApp}
                  className="bg-emerald-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition flex items-center justify-center gap-1.5"
                >
                  <Send className="h-3.5 w-3.5" /> WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Printable Bill Section */}
      {generatedBill && (
        <div className="hidden print:block font-mono text-black p-3 max-w-[300px] text-[11px] leading-tight mx-auto border border-black bg-white">
          <div className="text-center space-y-1 border-b border-black pb-2">
            <h2 className="font-black text-sm tracking-wider uppercase">{CafeDetails.name}</h2>
            <p className="text-[9px] font-sans text-gray-700">{CafeDetails.tagline}</p>
            <p className="text-[9px]">{CafeDetails.address}</p>
            <p className="text-[9px]">Ph: {CafeDetails.phone}</p>
            <div className="inline-block mt-1 px-2 py-0.5 border border-black text-[9px] font-bold uppercase">
              TPIN / PAN: {CafeDetails.panVatNo}
            </div>
          </div>

          <div className="my-2 text-[10px] space-y-1 border-b border-dashed border-black pb-2">
            <div className="flex justify-between font-bold">
              <span>INVOICE: #{generatedBill.billNo}</span>
              <span className="uppercase">{generatedBill.orderType || 'Takeaway'}</span>
            </div>
            <p><strong>Date:</strong> {generatedBill.date}</p>
            <p><strong>Customer:</strong> {generatedBill.customerName} ({generatedBill.customerPhone})</p>
          </div>

          <table className="w-full text-left my-2 border-b border-black">
            <thead>
              <tr className="border-b border-black font-extrabold text-[10px] uppercase">
                <th className="py-1">Item</th>
                <th className="text-center py-1">Qty</th>
                <th className="text-right py-1">Rate</th>
                <th className="text-right py-1">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {generatedBill.items.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-1 pr-1 font-semibold leading-none">{item.name}</td>
                  <td className="text-center py-1">{item.quantity}</td>
                  <td className="text-right py-1">{item.price}</td>
                  <td className="text-right py-1 font-bold">{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="space-y-1 text-[10px] border-b border-black pb-2">
            <div className="flex justify-between">
              <span>Sub Total:</span>
              <span className="font-bold">Rs. {generatedBill.subTotal}</span>
            </div>

            <div className="flex justify-between text-xs font-black border-t border-black pt-1 mt-1">
              <span>GRAND TOTAL:</span>
              <span>Rs. {generatedBill.grandTotal}</span>
            </div>
          </div>

          <div className="text-center mt-2 text-[9px] space-y-1">
            <p className="font-bold">Payment Mode: {generatedBill.paymentMethod.toUpperCase()}</p>
            <p className="text-[8px] pt-1">Goods once sold are non-refundable.</p>
            <p className="font-black text-[10px] pt-1 tracking-wider uppercase">*** Thank You! Visit Again ***</p>
          </div>
        </div>
      )}
    </div>
  );
}