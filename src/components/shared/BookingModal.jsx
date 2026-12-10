import Modal from '../ui/Modal.jsx';
import BookingForm from './BookingForm.jsx';

export default function BookingModal({ open, onClose, preset = {}, formKey = 0 }) {
  return (
    <Modal open={open} onClose={onClose} titleId="booking-title">
      <p className="eyebrow">Book a Service</p>
      <h2 id="booking-title" className="mt-3 font-display text-[26px] font-semibold leading-tight text-espresso sm:text-[30px]">
        Book Your Makeup
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-body">
        Share your occasion and preferred date — we will prepare your enquiry for WhatsApp so Mangalam can confirm
        availability with you.
      </p>
      <BookingForm key={formKey} preset={preset} onClose={onClose} />
    </Modal>
  );
}
