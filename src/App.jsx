import BookingPanel from './components/BookingPanel';
import HotelGrid from './components/HotelGrid';
import Toast from './components/Toast';
import { useHotel } from './hooks/useHotel';

function App() {
  const { rooms, loading, toast, lastBooking, lastBookedRooms, handleBook, handleRandom, handleReset } = useHotel();

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-amber-400 mb-1">Grand Horizon Hotel</h1>
          <p className="text-slate-400 text-sm tracking-widest uppercase">Room Reservation System</p>
        </div>

        <BookingPanel
          onBook={handleBook}
          onRandom={handleRandom}
          onReset={handleReset}
          loading={loading}
          lastBooking={lastBooking}
        />

        {loading && (
          <div className="text-center text-slate-400 text-sm mb-4">Processing...</div>
        )}

        <HotelGrid rooms={rooms} lastBookedRooms={lastBookedRooms} />
      </div>

      <Toast toast={toast} />
    </div>
  );
}

export default App;
