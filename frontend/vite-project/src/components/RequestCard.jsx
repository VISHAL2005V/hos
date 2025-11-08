export default function RequestCard({ from, to, type, reason, status }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 mb-3 flex justify-between items-center">
      <div>
        <p><b>From:</b> {from}</p>
        <p><b>To:</b> {to}</p>
        <p><b>Type:</b> {type}</p>
        <p><b>Reason:</b> {reason}</p>
        <p className="text-green-600 font-semibold">{status}</p>
      </div>
      <div className="w-16 h-16 bg-teal-100 rounded-full"></div>
    </div>
  );
}
