/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState } from 'react';
import BookingModal from '../shared/BookingModal.jsx';
import { business } from '../../data/business.js';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState({});
  const [formKey, setFormKey] = useState(0);

  const openBooking = useCallback((nextPreset = {}) => {
    // While a redirect URL is configured, every "Book Now" action opens it
    // in a new tab instead of the on-site booking modal.
    if (business.bookingUrl) {
      window.open(business.bookingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPreset(nextPreset);
    setFormKey((k) => k + 1);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking, isOpen: open }}>
      {children}
      <BookingModal open={open} onClose={closeBooking} preset={preset} formKey={formKey} />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
