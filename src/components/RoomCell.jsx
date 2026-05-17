const statusStyles = {
  available: 'bg-slate-700 border-slate-600 text-slate-300',
  occupied:  'bg-rose-700 border-rose-600 text-rose-100',
  booked:    'bg-amber-400 border-amber-300 text-slate-900',
};

const RoomCell = ({ room, isNew }) => {
  const style = statusStyles[room.status] || statusStyles.available;
  return (
    <div
      title={`Room ${room.roomNumber}`}
      className={`room-cell flex items-center justify-center rounded border aspect-square text-[10px] font-medium leading-none
        ${style} ${isNew ? 'animate-pop' : ''}`}
    >
      {room.roomNumber}
    </div>
  );
};

export default RoomCell;
