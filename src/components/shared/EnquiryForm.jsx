import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { SelectField, TextAreaField, TextField } from '../ui/FormField.jsx';
import { EnquiryOutcome } from './BookingForm.jsx';
import { courses } from '../../data/courses.js';
import { sendEnquiry } from '../../utils/whatsapp.js';
import {
  indianMobileSchema,
  nameSchema,
  optionalEmailSchema,
  requiredEmailSchema,
} from '../../utils/validation.js';

const courseStep1Schema = z.object({
  courseSlug: z.string().min(1, 'Please choose a course'),
});

const courseStep2Schema = z.object({
  name: nameSchema,
  mobile: indianMobileSchema,
  email: requiredEmailSchema,
  message: z.string().trim().max(500, 'Please keep this under 500 characters').optional(),
});

const contactSchema = z.object({
  name: nameSchema,
  mobile: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^(\+91[\s-]?)?[6-9]\d{9}$/.test(value),
      'Enter a valid 10-digit Indian mobile number',
    )
    .optional(),
  email: optionalEmailSchema,
  message: z.string().trim().min(1, 'Please write a message').max(1000, 'Please keep this under 1000 characters'),
});

function chipClass(active) {
  return `inline-flex min-h-[48px] items-center justify-center rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors duration-200 ${
    active
      ? 'bg-gold text-espresso shadow-sm'
      : 'border border-line bg-cream text-espresso/80 hover:border-gold-hover hover:text-espresso'
  }`;
}

export default function EnquiryForm({ mode = 'course', presetCourseSlug = '', idPrefix }) {
  const prefix = idPrefix || mode;
  const [outcome, setOutcome] = useState(null);
  const [step, setStep] = useState(presetCourseSlug ? 2 : 1);
  const isCourse = mode === 'course';

  const form = useForm({
    resolver: zodResolver(isCourse ? (step === 1 ? courseStep1Schema : courseStep2Schema) : contactSchema),
    defaultValues: isCourse
      ? { name: '', mobile: '', email: '', courseSlug: presetCourseSlug, message: '' }
      : { name: '', mobile: '', email: '', message: '' },
  });
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const courseSlug = watch('courseSlug');
  const selectedCourse = courseSlug ? courses.find((c) => c.slug === courseSlug) : null;

  const goNext = async () => {
    const valid = await form.trigger('courseSlug');
    if (valid) {
      setStep(2);
      setOutcome(null);
    }
  };

  const goBack = () => {
    setStep(1);
    setOutcome(null);
  };

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (isCourse) {
      const course = courses.find((c) => c.slug === values.courseSlug);
      setOutcome(
        sendEnquiry('Course admission enquiry — Mangalam Academy', {
          Name: values.name,
          Mobile: values.mobile,
          Email: values.email,
          'Preferred course': course ? course.title : values.courseSlug,
          Message: values.message,
        }),
      );
    } else {
      setOutcome(
        sendEnquiry('Contact enquiry — Mangalam website', {
          Name: values.name,
          Mobile: values.mobile,
          Email: values.email,
          Message: values.message,
        }),
      );
    }
  };

  if (!isCourse) {
    return (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id={`${prefix}-name`}
            label="Full name"
            required
            autoComplete="name"
            placeholder="Your full name"
            registration={register('name')}
            error={errors.name?.message}
          />
          <TextField
            id={`${prefix}-mobile`}
            label="Mobile number (optional)"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            registration={register('mobile')}
            error={errors.mobile?.message}
          />
        </div>
        <TextField
          id={`${prefix}-email`}
          label="Email address (optional)"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          registration={register('email')}
          error={errors.email?.message}
        />
        <TextAreaField
          id={`${prefix}-message`}
          label="Message"
          required
          rows={4}
          placeholder="How can Mangalam help you?"
          registration={register('message')}
          error={errors.message?.message}
        />
        <EnquiryOutcome status={outcome} />
        <div>
          <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full sm:w-auto">
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {isSubmitting ? 'Preparing…' : 'Send Enquiry on WhatsApp'}
          </Button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div aria-live="polite">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
          Step {step} of 2 — {step === 1 ? 'Choose your course' : 'Your details'}
        </p>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {[1, 2].map((s) => (
            <span key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? 'bg-gold' : 'bg-beige'}`} />
          ))}
        </div>
      </div>

      {step === 1 ? (
        <div className="flex flex-col gap-5">
          <div>
            <p className="mb-2 text-[14px] font-semibold text-espresso" id={`${prefix}-course-label`}>
              Preferred course <span className="text-error">*</span>
            </p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={`${prefix}-course-label`}>
              {courses.map((course) => (
                <button
                  key={course.slug}
                  type="button"
                  role="radio"
                  aria-checked={courseSlug === course.slug}
                  onClick={() => setValue('courseSlug', course.slug, { shouldValidate: true })}
                  className={chipClass(courseSlug === course.slug)}
                >
                  {course.title}
                </button>
              ))}
            </div>
            {errors.courseSlug ? (
              <p role="alert" className="mt-1.5 text-[13px] font-medium text-error">
                {errors.courseSlug.message}
              </p>
            ) : null}
          </div>

          <SelectField
            id={`${prefix}-course`}
            label="Or choose from the list"
            registration={register('courseSlug')}
            options={[
              { value: '', label: 'Select a course' },
              ...courses.map((c) => ({ value: c.slug, label: c.title })),
            ]}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {selectedCourse ? (
            <p className="rounded-xl border border-line bg-beige px-4 py-3 text-[14px] text-espresso">
              Course: <strong>{selectedCourse.title}</strong>
            </p>
          ) : null}
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              id={`${prefix}-name`}
              label="Full name"
              required
              autoComplete="name"
              placeholder="Your full name"
              registration={register('name')}
              error={errors.name?.message}
            />
            <TextField
              id={`${prefix}-mobile`}
              label="Mobile number"
              required
              type="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              registration={register('mobile')}
              error={errors.mobile?.message}
            />
          </div>
          <TextField
            id={`${prefix}-email`}
            label="Email address"
            required
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            registration={register('email')}
            error={errors.email?.message}
          />
          <TextAreaField
            id={`${prefix}-message`}
            label="Message (optional)"
            rows={3}
            placeholder="Anything you would like the academy to know…"
            registration={register('message')}
            error={errors.message?.message}
          />
        </div>
      )}

      <EnquiryOutcome status={outcome} />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {step === 2 ? (
          <Button type="button" variant="secondary" onClick={goBack} className="w-full sm:w-auto">
            <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            Back
          </Button>
        ) : null}
        {step === 1 ? (
          <Button type="button" variant="primary" onClick={goNext} className="w-full sm:w-auto">
            Continue
          </Button>
        ) : (
          <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full sm:w-auto">
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {isSubmitting ? 'Preparing…' : 'Request a Callback'}
          </Button>
        )}
      </div>
    </form>
  );
}
