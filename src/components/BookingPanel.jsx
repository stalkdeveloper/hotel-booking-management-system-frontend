import { useState } from 'react';

const BookingPanel = ({ onBook, onRandom, onReset, loading, lastBooking }) => {
  const [count, setCount] = useState(1);

  const handleBook = () => {
    const val = parseInt(count, 10);
    if (!val || val < 1 || val > 5) return;
    onBook(val);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[160px]">
          <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
            No. of Rooms
          </label>
          <input
            type="number"
            min={1}
            max={5}
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />
        </div>
        <button
          onClick={handleBook}
          disabled={loading}
          className="bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-900 font-semibold px-8 py-3 rounded-lg transition-all duration-200 active:scale-95"
        >
          Book
        </button>
        <button
          onClick={onRandom}
          disabled={loading}
          className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 active:scale-95"
        >
          Random
        </button>
        <button
          onClick={onReset}
          disabled={loading}
          className="bg-rose-900 hover:bg-rose-800 disabled:opacity-50 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 active:scale-95"
        >
          Reset
        </button>
      </div>

      {lastBooking && (
        <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap gap-4 items-center">
          <p className="text-xs text-amber-400 uppercase tracking-widest">Last Booking</p>
          <span className="text-slate-400 text-sm">
            Rooms: <span className="text-white font-semibold">{lastBooking.bookedRooms.join(', ')}</span>
          </span>
          <span className="text-slate-400 text-sm">
            Travel Time: <span className="text-amber-400 font-semibold">{lastBooking.travelTime} min</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default BookingPanel;
