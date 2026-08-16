'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, X, Trash2, Plus, Minus, MessageCircle, QrCode, AlertCircle, Bike, MapPin, ExternalLink } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [mapLink, setMapLink] = useState('');
  const [note, setNote] = useState('');
  const [showQR, setShowQR] = useState(false);

  if (!isOpen) return null;

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const deliveryFee = totalItems >= 5 ? 0 : 50;
  const finalBill = totalPrice + deliveryFee;

  const WHATSAPP_NUMBER = '9779818840832';

  // Google Maps खोल्ने फङ्क्सन
  const handleOpenGoogleMaps = () => {
    window.open('https://www.google.com/maps', '_blank');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) setPhone(value);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[0-9]/g, '');
    setName(value);
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (totalItems < 2) {
      alert('Minimum 2 drinks required for Nearby Express Delivery!');
      return;
    }

    const cleanName = name.trim();
    if (cleanName.length < 3) {
      alert('Please enter a valid Name (at least 3 characters long).');
      return;
    }

    const cleanPhone = phone.trim();
    if (!/^\d{10}$/.test(cleanPhone)) {
      alert('Please enter a valid 10-digit Phone Number.');
      return;
    }

    const cleanAddress = address.trim();
    if (cleanAddress.length < 4) {
      alert('Please enter a Delivery Address / Area Name.');
      return;
    }

    let msg = `=========================\n`;
    msg += `🛵 *DREAM CAFE - EXPRESS DELIVERY*\n`;
    msg += `=========================\n\n`;
    msg += `👤 *Customer:* ${cleanName}\n`;
    msg += `📞 *Phone:* ${cleanPhone}\n`;
    msg += `🏠 *Address:* ${cleanAddress}\n`;
    if (mapLink.trim()) {
      msg += `📍 *Google Map Link:* ${mapLink.trim()}\n`;
    }
    if (note.trim()) {
      msg += `📝 *Note:* ${note.trim()}\n`;
    }
    msg += `\n---------------------------------\n`;
    msg += `📋 *ORDERED ITEMS:*\n`;
    msg += `---------------------------------\n`;

    cart.forEach((cartItem, idx) => {
      const extra = cartItem.size.includes('Venty') ? 50 : 0;
      msg += `${idx + 1}. *${cartItem.item.name}* (${cartItem.size})\n`;
      msg += `   └ Quantity: ${cartItem.quantity}x\n`;
      msg += `   └ Sugar: ${cartItem.sugar} | Ice: ${cartItem.ice}\n`;
      msg += `   └ Price: Rs. ${(cartItem.item.price + extra) * cartItem.quantity}\n\n`;
    });

    msg += `---------------------------------\n`;
    msg += `🥤 *Subtotal:* Rs. ${totalPrice}\n`;
    msg += `🛵 *Delivery Charge:* ${deliveryFee === 0 ? 'FREE (5+ Drinks)' : `Rs. ${deliveryFee}`}\n`;
    msg += `💵 *TOTAL BILL:* Rs. ${finalBill}\n`;
    msg += `=========================\n\n`;
    msg += `⚠️ *Note:* Payment screenshot attached on WhatsApp.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF6F0] text-[#2C2623] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE3D2] bg-white px-5 py-3.5 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#C86D51]" />
            <h2 className="font-extrabold text-base">Express Delivery Cart</h2>
          </div>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-[#FAF6F0] transition-colors">
            <X className="h-5 w-5 text-[#7A7067]" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          <div className="space-y-2.5">
            <h3 className="text-[11px] font-extrabold uppercase text-[#7A7067] tracking-wider px-1">Selected Drinks</h3>
            {cart.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#7A7067]">
                Your cart is empty. <br /> Select min 2 drinks to start express delivery order!
              </div>
            ) : (
              cart.map((cartItem) => {
                const extraPrice = cartItem.size.includes('Venty') ? 50 : 0;
                const itemTotal = (cartItem.item.price + extraPrice) * cartItem.quantity;
                return (
                  <div key={cartItem.item.id} className="rounded-2xl bg-white p-3 border border-[#EAE3D2] shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold text-[#C86D51] uppercase">{cartItem.item.koreanName}</span>
                        <h4 className="text-xs font-extrabold">{cartItem.item.name}</h4>
                        <p className="text-[10px] text-[#7A7067] mt-0.5">{cartItem.size} • Sugar: {cartItem.sugar} • Ice: {cartItem.ice}</p>
                      </div>
                      <button onClick={() => removeFromCart(cartItem.item.id)} className="text-rose-400 hover:text-rose-600 p-1">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#FAF6F0] pt-2">
                      <div className="flex items-center border border-[#EAE3D2] rounded-full bg-[#FAF6F0]">
                        <button type="button" onClick={() => updateQuantity(cartItem.item.id, -1)} className="px-2.5 py-0.5 text-xs font-bold"><Minus className="h-3 w-3" /></button>
                        <span className="px-2 text-xs font-black">{cartItem.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(cartItem.item.id, 1)} className="px-2.5 py-0.5 text-xs font-bold"><Plus className="h-3 w-3" /></button>
                      </div>
                      <span className="text-xs font-black text-[#2C2623]">Rs. {itemTotal}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {cart.length > 0 && (
            <div className="rounded-2xl border border-[#EAE3D2] bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-extrabold uppercase text-[#7A7067] tracking-wider">Delivery Info (1-2 KM)</h3>
                <span className="flex items-center gap-1 text-[10px] font-extrabold text-[#C86D51]">
                  <Bike className="h-3.5 w-3.5" /> 15-20 Mins Delivery
                </span>
              </div>

              <div className={`rounded-xl p-2 text-[10px] font-bold border ${totalItems >= 5 ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-orange-50 border-orange-200 text-orange-800'}`}>
                {totalItems < 2 ? (
                  '⚠️ Min 2 drinks needed for delivery.'
                ) : totalItems >= 5 ? (
                  '🎉 Free Delivery Applied (5+ Drinks)!'
                ) : (
                  `🛵 Delivery Fee: Rs. 50 (Add ${5 - totalItems} more drink for FREE delivery)`
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  required
                  value={name}
                  onChange={handleNameChange}
                  className="rounded-xl border border-[#EAE3D2] bg-[#FAF6F0] p-2.5 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
                />
                <input
                  type="tel"
                  placeholder="Phone (10 Digits) *"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={handlePhoneChange}
                  className="rounded-xl border border-[#EAE3D2] bg-[#FAF6F0] p-2.5 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <input
                type="text"
                placeholder="Area Name / Landmark (e.g. Newroad, Peepalbot) *"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-[#EAE3D2] bg-[#FAF6F0] p-2.5 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
              />

              {/* Easy Google Maps Pin Box */}
              <div className="rounded-xl bg-[#FAF6F0] p-2.5 border border-[#EAE3D2] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#2C2623] flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C86D51]" /> Exact Location Pin (Optional)
                  </span>
                  <button
                    type="button"
                    onClick={handleOpenGoogleMaps}
                    className="flex items-center gap-1 rounded-lg bg-[#2C2623] px-2.5 py-1 text-[10px] font-extrabold text-amber-300 hover:bg-[#C86D51] hover:text-white transition-all shrink-0"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Paste Google Maps link here..."
                  value={mapLink}
                  onChange={(e) => setMapLink(e.target.value)}
                  className="w-full rounded-lg border border-[#EAE3D2] bg-white p-2 text-[11px] font-medium focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <input
                type="text"
                placeholder="Notes (e.g. Less sugar, extra straw)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-xl border border-[#EAE3D2] bg-[#FAF6F0] p-2.5 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
              />

              <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-2 text-[#2C2623]">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[10px] font-semibold leading-snug">
                  <span className="font-extrabold text-amber-800">Notice:</span> Advance payment required before dispatching rider.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowQR(!showQR)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FAF6F0] border border-[#EAE3D2] py-2 text-xs font-bold text-[#2C2623] hover:bg-[#F3EBE1] transition-all"
              >
                <QrCode className="h-4 w-4 text-[#C86D51]" /> {showQR ? 'Hide Payment QR' : 'Pay Advance via Fonepay / eSewa QR'}
              </button>

              {showQR && (
                <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF6F0] p-3 text-center space-y-2">
                  <p className="text-[11px] font-extrabold text-[#2C2623]">Scan QR to Pay Rs. {finalBill}</p>
                  <div className="mx-auto w-full max-w-[190px] overflow-hidden rounded-xl border border-[#EAE3D2] bg-white p-2 shadow-sm">
                    <Image
                      src="/qr-code.jpg"
                      alt="Fonepay QR Code"
                      width={190}
                      height={190}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                  <p className="text-[9px] font-bold text-[#C86D51]">
                    Attach payment screenshot on WhatsApp after scan
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#EAE3D2] bg-white p-4 shrink-0 shadow-lg space-y-2">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#7A7067]">
                <span>Drinks Subtotal</span>
                <span>Rs. {totalPrice}</span>
              </div>
              <div className="flex justify-between text-[#7A7067]">
                <span>Delivery Charge</span>
                <span>{deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-[#2C2623] pt-1 border-t border-[#FAF6F0]">
                <span>Total Amount</span>
                <span className="text-[#C86D51]">Rs. {finalBill}</span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 py-3 text-xs font-extrabold text-white shadow-md hover:bg-emerald-800 transition-all active:scale-95"
            >
              <MessageCircle className="h-4 w-4" /> Send Direct Delivery Order via WhatsApp
            </button>
          </div>
        )}

      </div>
    </div>
  );
}