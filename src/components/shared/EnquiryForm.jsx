import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { TextField, TextAreaField } from '../ui/FormField.jsx';
import { courses } from '../../data/courses.js';
import { sendEnquiry } from '../../utils/whatsapp.js';
import { nameSchema, optionalEmailSchema, indianMobileSchema } from '../../utils/validation.js';

const courseStep1Schema = z.object({
  courseSlug: z.string().min(1, 'Please choose a course'),
});

const courseStep2Schema = z.object({
  name: nameSchema,
  mobile: indianMobileSchema,
  email: optionalEmailSchema,
  message: z.string().trim().max(500, 'Please keep this under 500 characters').optional(),
});

const contactStep1Schema = z.object({
  name: nameSchema,
  mobile: indianMobileSchema,
});

const contactStep2Schema = z.object({
  serviceType: z.string().min(1, 'Please choose a service type'),
});

const contactStep3Schema = z.object({
  name: nameSchema,
  mobile: indianMobileSchema,
  serviceType: z.string().min(1, 'Please choose a service type'),
  message: z.string().trim().max(500, 'Please keep this under 500 characters').optional(),
});

const SERVICE_TYPES = [
  { value: 'makeup', label: 'Makeup' },
  { value: 'academy', label: 'Academy' },
  { value: 'collaboration', label: 'Collaboration' },
];

function chipClass(active) {
  return `inline-flex min-h-[40px] items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${
    active ? 'bg-gold text-espresso shadow-sm' : 'border border-line bg-cream text-espresso/80 hover:border-gold-hover hover:text-espresso'
  }`;
}

function stepClass(num, step) {
  return `h-1.5 flex-1 rounded-full ${num <= step ? 'bg-gold' : 'bg-beige'}`;
}

export default function EnquiryForm({ mode = 'course', presetCourseSlug = '', idPrefix }) {
  const prefix = idPrefix || mode;
  const [step, setStep] = useState(presetCourseSlug ? 2 : 1);
  const isCourse = mode === 'course';

  const form = useForm({
    resolver: zodResolver(
      isCourse
        ? step === 1
          ? courseStep1Schema
          : courseStep2Schema
        : step === 1
        ? contactStep1Schema
        : step === 2
        ? contactStep2Schema
        : contactStep3Schema,
    ),
    defaultValues: isCourse
      ? { name: '', mobile: '', email: '', courseSlug: presetCourseSlug, message: '' }
      : { name: '', mobile: '', serviceType: '', message: '' },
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
  const serviceType = watch('serviceType');

  const goNext = async () => {
    const fields = isCourse
      ? 'courseSlug'
      : step === 1
      ? ['name', 'mobile']
      : 'serviceType';
    const valid = await form.trigger(fields);
    if (valid) {
      setStep((s) => s + 1);
    }
  };

  const goBack = () => {
    setStep((s) => s - 1);
  };

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (isCourse) {
      const course = courses.find((c) => c.slug === values.courseSlug);
      sendEnquiry('Course admission enquiry — Mangalam Academy', {
        Name: values.name,
        Mobile: values.mobile,
        Email: values.email,
        'Preferred course': course ? course.title : values.courseSlug,
        Message: values.message,
      });
    } else {
      sendEnquiry('Contact enquiry — Mangalam website', {
        Name: values.name,
        Mobile: values.mobile,
        'Service type': values.serviceType.charAt(0).toUpperCase() + values.serviceType.slice(1),
        Message: values.message || '—',
      });
    }
  };

  const stepper = (
    <div className="flex gap-2 mb-4 justify-center sm:justify-start">
      {[1, 2, 3].map((num) => (
        <div key={num} className={`w-full sm:w-[44px] h-1.5 rounded-full ${stepClass(num, step)}`} />
      ))}
    </div>
  );

  // ---- course mode (2 steps: choose course + details) ----
  if (isCourse) {
    return (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-md mx-auto p-4 sm:p-6">
        <div className="flex gap-2 mb-4 justify-center sm:justify-start">
          {[1, 2].map((num) => (
            <div key={num} className={`w-full sm:w-[44px] h-1.5 rounded-full ${stepClass(num, step)}`} />
          ))}
        </div>

        {/* step 1: choose course */}
        {step === 1 ? (
          <>
            <div className="grid gap-3 mb-4 sm:grid-cols-2">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-error mb-2">Preferred course <span className="text-error">*</span></p>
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

            <Button
              type="button"
              variant="primary"
              onClick={goNext}
              className="w-full sm:w-auto rounded-xl py-3 font-semibold text-espresso transition-colors hover:bg-espresso active:bg-[#33200f]"
            >
              Continue
            </Button>
          </>
        ) : null}

        {/* step 2: course details + submit */}
        {step === 2 ? (
          <>
            <div className="grid gap-3 mb-4 sm:grid-cols-2">
              {selectedCourse ? (
                <p className="rounded-xl border border-line bg-beige px-4 py-3 text-[14px] text-espresso">
                  Course: <strong>{selectedCourse.title}</strong>
                </p>
              ) : null}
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
              <TextField
                id={`${prefix}-email`}
                label="Email address"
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

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={goBack}
                className="w-full sm:w-auto rounded-xl py-2.5 font-medium text-espresso transition-colors hover:bg-beige active:bg-[#f5e9db]"
              >
                <ArrowLeft className="h-[16px] w-[16px]" strokeWidth={1.75} aria-hidden="true" />
                Back
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full sm:w-auto rounded-xl py-3 font-semibold text-espresso transition-colors hover:bg-espresso active:bg-[#33200f]"
              >
                <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                {isSubmitting ? 'Preparing…' : 'Request a Callback'}
              </Button>
            </div>
          </>
        ) : null}
      </form>
    );
  }

  // ---- contact mode (3 steps: name+mobile → service type → message) ----
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="max-w-md mx-auto p-4 sm:p-6">
      {stepper}

      {/* step 1: name + mobile */}
      {step === 1 ? (
        <>
          <div className="grid gap-3 mb-4 sm:grid-cols-2">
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

          <Button
            type="button"
            variant="primary"
            onClick={goNext}
            className="w-full sm:w-auto rounded-xl py-3 font-semibold text-espresso transition-colors hover:bg-espresso active:bg-[#33200f]"
          >
            Continue
          </Button>
        </>
      ) : null}

      {/* step 2: service type chips */}
      {step === 2 ? (
        <>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-error mb-3">Service type <span className="text-error">*</span></p>
          <div className="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-labelledby={`${prefix}-service-label`}>
            {SERVICE_TYPES.map((svc) => (
              <button
                key={svc.value}
                type="button"
                role="radio"
                aria-checked={serviceType === svc.value}
                onClick={() => setValue('serviceType', svc.value, { shouldValidate: true })}
                className={chipClass(serviceType === svc.value)}
              >
                {svc.label}
              </button>
            ))}
          </div>
          {errors.serviceType ? (
            <p role="alert" className="mt-1.5 text-[13px] font-medium text-error">
              {errors.serviceType.message}
            </p>
          ) : null}

          <Button
            type="button"
            variant="primary"
            onClick={goNext}
            className="w-full sm:w-auto rounded-xl py-3 font-semibold text-espresso transition-colors hover:bg-espresso active:bg-[#33200f]"
          >
            Continue
          </Button>
        </>
      ) : null}

      {/* step 3: optional message + submit */}
      {step === 3 ? (
        <>
          <div className="grid gap-3 mb-4">
            <TextAreaField
              id={`${prefix}-message`}
              label="Message (optional)"
              rows={4}
              placeholder="Anything you'd like to add…"
              registration={register('message')}
              error={errors.message?.message}
            />
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={goBack}
              className="w-full sm:w-auto rounded-xl py-2.5 font-medium text-espresso transition-colors hover:bg-beige active:bg-[#f5e9db]"
            >
              <ArrowLeft className="h-[16px] w-[16px]" strokeWidth={1.75} aria-hidden="true" />
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="w-full sm:w-auto rounded-xl py-3 font-semibold text-espresso transition-colors hover:bg-espresso active:bg-[#33200f]"
            >
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              {isSubmitting ? 'Preparing…' : 'Send Enquiry on WhatsApp'}
            </Button>
          </div>
        </>
      ) : null}
    </form>
  );
}