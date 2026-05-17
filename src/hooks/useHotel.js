import { useState, useEffect, useCallback } from 'react';
import * as roomService from '../services/roomService';

export const useHotel = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastBooking, setLastBooking] = useState(null);
  const [lastBookedRooms, setLastBookedRooms] = useState([]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchRooms = useCallback(async () => {
    try {
      const res = await roomService.getRooms();
      setRooms(res.data.data);
    } catch {
      showToast('Failed to load rooms', 'error');
    }
  }, []);

  useEffect(() => { fetchRooms(); }, [fetchRooms]);

  const handleBook = async (count) => {
    setLoading(true);
    try {
      const res = await roomService.bookRooms(count);
      const { booking, rooms: updatedRooms } = res.data.data;
      setRooms(updatedRooms);
      setLastBooking(booking);
      setLastBookedRooms(booking.bookedRooms);
      showToast(`Booked: ${booking.bookedRooms.join(', ')}`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Booking failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRandom = async () => {
    setLoading(true);
    try {
      const res = await roomService.randomOccupancy();
      setRooms(res.data.data);
      setLastBooking(null);
      setLastBookedRooms([]);
      showToast('Random occupancy applied');
    } catch {
      showToast('Failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setLoading(true);
    try {
      const res = await roomService.resetAll();
      setRooms(res.data.data);
      setLastBooking(null);
      setLastBookedRooms([]);
      showToast('All rooms reset');
    } catch {
      showToast('Reset failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return { rooms, loading, toast, lastBooking, lastBookedRooms, handleBook, handleRandom, handleReset };
};
