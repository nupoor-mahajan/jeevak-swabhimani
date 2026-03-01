export default function DonatePage() {
  return (
    <div className="max-w-2xl mx-auto py-20 px-6 text-center">
      <h1 className="text-4xl font-bold mb-4">Support Our Cause</h1>
      <p className="text-gray-600 mb-8">Scan the QR code below to donate directly via any UPI app (GPay, PhonePe, Paytm).</p>
      
      <div className="bg-white p-8 inline-block rounded-3xl shadow-lg border-4 border-blue-50">
        {/* Placeholder for UPI QR */}
        <div className="w-64 h-64 bg-slate-200 flex items-center justify-center mb-4 mx-auto rounded-lg">
           <p className="text-xs text-slate-500 p-4">[Place your UPI QR Code Image here: public/upi-qr.png]</p>
        </div>
        <p className="font-mono font-bold text-lg">ngo-handle@upi</p>
      </div>

      <div className="mt-10 p-6 bg-blue-50 rounded-xl text-left">
        <h3 className="font-bold text-blue-900 mb-2">Legal Compliance Notice:</h3>
        <ul className="text-sm text-blue-800 list-disc ml-5 space-y-1">
          <li>Donations are tax-exempt under Section 80G (if applicable).</li>
          <li>We do not store your bank or UPI pin details.</li>
          <li>For receipts, please email your transaction ID to help@ngo.org.</li>
        </ul>
      </div>
    </div>
  );
}