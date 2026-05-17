import RoomCell from './RoomCell';

const HotelGrid = ({ rooms, lastBookedRooms }) => {
  const byFloor = {};
  rooms.forEach((r) => {
    if (!byFloor[r.floor]) byFloor[r.floor] = [];
    byFloor[r.floor].push(r);
  });

  const floors = Array.from({ length: 10 }, (_, i) => i + 1).reverse();
  const available = rooms.filter((r) => r.status === 'available').length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <div className="flex flex-wrap gap-6 mb-5 items-center">
        <h2 className="text-xl text-white font-medium">Floor Plan</h2>
        <div className="flex gap-4 ml-auto text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 rounded bg-slate-700 border border-slate-600" /> Available
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 rounded bg-rose-700" /> Occupied
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 rounded bg-amber-400" /> Booked
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        {/* <div className="flex flex-col gap-1 w-10 shrink-0">
          {floors.map((floor) => (
            <div key={floor} className="flex items-center justify-center text-xs text-slate-500 font-medium h-8">
              F{floor}
            </div>
          ))}
        </div> */}

        <div className="flex-1 flex flex-col gap-1">
          {floors.map((floor) => {
            const floorRooms = (byFloor[floor] || []).sort((a, b) => a.position - b.position);
            return (
              <div key={floor} className="grid grid-cols-10 gap-1">
                {floorRooms.map((room) => (
                  <RoomCell
                    key={room.roomNumber}
                    room={room}
                    isNew={lastBookedRooms.includes(room.roomNumber)}
                  />
                ))}
                {Array.from({ length: 10 - floorRooms.length }).map((_, i) => (
                  <div key={`pad-${floor}-${i}`} className="aspect-square" />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 text-right text-xs text-slate-500">
        {available} / {rooms.length} rooms available
      </div>
    </div>
  );
};

export default HotelGrid;
