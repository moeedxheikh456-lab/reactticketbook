import React from "react";

const passengers = [
  { name: "Ali Khan", seat: "A1", age: 22, gender: "Male", ticketNo: "TK-1001" },
  { name: "Sara Ahmed", seat: "A2", age: 20, gender: "Female", ticketNo: "TK-1002" },
  { name: "Hassan Raza", seat: "A3", age: 25, gender: "Male", ticketNo: "TK-1003" },
];

export default function Ticket() {
  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .ticket { box-shadow: none !important; border: 1px solid #000 !important; }
        }
      `}</style>

      <div className="no-print text-center mb-5">
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Print Ticket
        </button>
      </div>

      <div className="max-w-4xl mx-auto bg-white ticket shadow-xl rounded-xl overflow-hidden">
        
        <div className="bg-blue-700 text-white p-5">
          <h1 className="text-2xl font-bold">Bus Ticket</h1>
          <p>Travel Made Easy</p>
        </div>

        <div className="p-5 grid grid-cols-3 border-b">
          <div>
            <p className="text-gray-500 text-sm">From</p>
            <p className="font-bold">Lahore</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Time</p>
            <p className="font-bold">08:30 PM</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-sm">To</p>
            <p className="font-bold">Karachi</p>
          </div>
        </div>

        <div className="p-5">
          <h2 className="font-bold mb-3">Passengers</h2>

          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">#</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Seat</th>
                <th className="border p-2">Age</th>
                <th className="border p-2">Gender</th>
                <th className="border p-2">Ticket No</th>
              </tr>
            </thead>

            <tbody>
              {passengers.map((p, i) => (
                <tr key={i}>
                  <td className="border p-2">{i + 1}</td>
                  <td className="border p-2">{p.name}</td>
                  <td className="border p-2">{p.seat}</td>
                  <td className="border p-2">{p.age}</td>
                  <td className="border p-2">{p.gender}</td>
                  <td className="border p-2">{p.ticketNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}