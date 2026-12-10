import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, ChevronDown, Info, MessageCircle } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { SelectField, TextAreaField, TextField } from '../ui/FormField.jsx';
import { getServiceBySlug, otherServices, services, weddingServices } from '../../data/services.js';
import { sendEnquiry } from '../../utils/whatsapp.js';
import {
  futureDateSchema,
  indianMobileSchema,
  nameSchema,
  optionalEmailSchema,
  todayISODate,
} from '../../utils/validation.js';

const step1Schema = z.object({
  category: z
    .string()
    .min(1, 'Please choose a service category')
    .refine((value) => ['wedding', 'other'].includes(value), 'Please choose a service category'),
  serviceSlug: z.string().min(1, 'Please choose a service'),
});

const step2Schema = z.object({
  date: futureDateSchema('Please choose a future event date'),
  location: z.string().trim().max(120, 'Location looks too long').optional(),
});

const step3Schema = z.object({
  name: nameSchema,
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  notes: z.string().trim().max(500, 'Please keep this under 500 characters').optional(),
});

const categoryOptions = [
  { value: 'wedding', label: 'Wedding Functions' },
  { value: 'other', label: 'Other Makeup Services' },
];

const STEP_LABELS = ['Choose your look', 'Date & place', 'Your details'];

function chipClass(active) {
  return `inline-flex min-h-[48px] items-center justify-center rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors duration-200 ${
    active
      ? 'bg-gold text-espresso shadow-sm'
      : 'border border-line bg-cream text-espresso/80 hover:border-gold-hover hover:text-espresso'
  }`;
}

export function EnquiryOutcome({ status }) {
  if (!status) return null;
  if (status === 'sent') {
    return (
      <div className="flex gap-3 rounded-xl border border-gold bg-beige px-4 py-3" role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-espresso" strokeWidth={1.75} aria-hidden="true" />
        <p className="text-[14px] leading-relaxed text-espresso">
          Opening the enquiry page for you — please complete your enquiry there and Mangalam will get back to you.
        </p>
      </div>
    );
  }
  return (
    <div className="flex gap-3 rounded-xl border border-line bg-beige px-4 py-3" role="status">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-espresso" strokeWidth={1.75} aria-hidden="true" />
      <p className="text-[14px] leading-relaxed text-espresso">
        WhatsApp contact is not configured on this site yet, so the enquiry could not be sent from here. Please reach
        Mangalam directly using the contact details on the Contact page.
      </p>
    </div>
  );
}

export default function BookingForm({ preset = {}, onClose }) {
  const [outcome, setOutcome] = useState(null);
  const [step, setStep] = useState(preset.category && preset.serviceSlug ? 2 : 1);
  const [moreOpen, setMoreOpen] = useState(false);

  const form = useForm({
    resolver: zodResolver(step === 1 ? step1Schema : step === 2 ? step2Schema : step3Schema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      category: preset.category || '',
      serviceSlug: preset.serviceSlug || '',
      date: '',
      location: '',
      notes: '',
    },
  });
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const category = watch('category');
  const serviceSlug = watch('serviceSlug');

  useEffect(() => {
    if (!category || !serviceSlug) return;
    const valid = services.some((s) => s.category === category && s.slug === serviceSlug);
    if (!valid) setValue('serviceSlug', '');
  }, [category, serviceSlug, setValue]);

  const serviceOptions =
    category === 'wedding' || category === 'other'
      ? services.filter((s) => s.category === category).map((s) => ({ value: s.slug, label: s.title }))
      : [];

  const goNext = async () => {
    const valid = await form.trigger(step === 1 ? ['category', 'serviceSlug'] : ['date', 'location']);
    if (valid) {
      setStep((s) => Math.min(s + 1, 3));
      setOutcome(null);
    }
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 1));
    setOutcome(null);
  };

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const service = getServiceBySlug(values.serviceSlug);
    const status = sendEnquiry('New booking enquiry — Mangalam website', {
      Name: values.name,
      Mobile: values.mobile,
      Email: values.email,
      'Service category': values.category === 'wedding' ? 'Wedding Functions' : 'Other Makeup Services',
      'Preferred service': service ? service.title : values.serviceSlug,
      'Preferred event date': values.date,
      'Event location': values.location,
      'Additional requirements': values.notes,
    });
    setOutcome(status);
  };

  const selectedService = serviceSlug ? getServiceBySlug(serviceSlug) : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
      <div aria-live="polite">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
          Step {step} of 3 — {STEP_LABELS[step - 1]}
        </p>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((s) => (
            <span key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? 'bg-gold' : 'bg-beige'}`} />
          ))}
        </div>
      </div>

      {step === 1 ? (
        <div className="flex flex-col gap-5">
          <div>
            <p className="mb-2 text-[14px] font-semibold text-espresso" id="booking-category-label">
              Service category <span className="text-error">*</span>
            </p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="booking-category-label">
              {categoryOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={category === option.value}
                  onClick={() => setValue('category', option.value, { shouldValidate: true })}
                  className={chipClass(category === option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {errors.category ? (
              <p role="alert" className="mt-1.5 text-[13px] font-medium text-error">
                {errors.category.message}
              </p>
            ) : null}
          </div>

          <div>
            <p className="mb-2 text-[14px] font-semibold text-espresso" id="booking-service-label">
              Preferred service <span className="text-error">*</span>
            </p>
            {category ? (
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="booking-service-label">
                {(category === 'wedding' ? weddingServices : otherServices).map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    role="radio"
                    aria-checked={serviceSlug === service.slug}
                    onClick={() => setValue('serviceSlug', service.slug, { shouldValidate: true })}
                    className={chipClass(serviceSlug === service.slug)}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-[14px] text-muted">Choose a category first, then pick your service.</p>
            )}
            {errors.serviceSlug ? (
              <p role="alert" className="mt-1.5 text-[13px] font-medium text-error">
                {errors.serviceSlug.message}
              </p>
            ) : null}
          </div>

          <SelectField
            id="booking-service-select"
            label="Or choose from the full list"
            registration={register('serviceSlug')}
            options={[{ value: '', label: category ? 'Select a service' : 'Choose a category first' }, ...serviceOptions]}
          />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="flex flex-col gap-5">
          {selectedService ? (
            <p className="rounded-xl border border-line bg-beige px-4 py-3 text-[14px] text-espresso">
              Booking: <strong>{selectedService.title}</strong>
              {category === 'wedding' ? ' (Wedding Functions)' : ' (Other Makeup Services)'}
            </p>
          ) : null}
          <TextField
            id="booking-date"
            label="Preferred event date"
            required
            type="date"
            min={todayISODate()}
            registration={register('date')}
            error={errors.date?.message}
          />
          <TextField
            id="booking-location"
            label="Event location (optional)"
            placeholder="City / venue"
            autoComplete="address-level2"
            registration={register('location')}
            error={errors.location?.message}
          />
        </div>
      ) : null}

      {step === 3 ? (
        <div className="flex flex-col gap-5">
          <TextField
            id="booking-name"
            label="Full name"
            required
            autoComplete="name"
            placeholder="Your full name"
            registration={register('name')}
            error={errors.name?.message}
          />
          <TextField
            id="booking-mobile"
            label="Mobile number"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            hint="With or without +91"
            registration={register('mobile')}
            error={errors.mobile?.message}
          />

          <div>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-espresso underline-offset-4 hover:underline"
            >
              Add more details (optional)
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
            {moreOpen ? (
              <div className="mt-3 flex flex-col gap-5">
                <TextField
                  id="booking-email"
                  label="Email (optional)"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  registration={register('email')}
                  error={errors.email?.message}
                />
                <TextAreaField
                  id="booking-notes"
                  label="Additional requirements (optional)"
                  rows={3}
                  placeholder="Tell us about your outfit, look preferences, number of people, and anything else helpful…"
                  registration={register('notes')}
                  error={errors.notes?.message}
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <EnquiryOutcome status={outcome} />

      <div className="sticky bottom-0 -mx-5 flex flex-col gap-3 border-t border-line bg-cream px-5 pb-2 pt-3 sm:static sm:mx-0 sm:border-t-0 sm:bg-transparent sm:p-0">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {step > 1 ? (
            <Button type="button" variant="secondary" onClick={goBack} className="w-full sm:w-auto">
              <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              Back
            </Button>
          ) : onClose ? (
            <Button type="button" variant="ghost" onClick={onClose} className="min-h-[48px]">
              Cancel
            </Button>
          ) : null}

          {step < 3 ? (
            <Button type="button" variant="primary" onClick={goNext} className="w-full sm:w-auto">
              Continue
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full sm:w-auto">
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              {isSubmitting ? 'Preparing…' : 'Send Enquiry on WhatsApp'}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
