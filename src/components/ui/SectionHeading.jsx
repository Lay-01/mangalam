import Reveal from '../shared/Reveal.jsx';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  titleAs: TitleTag = 'h2',
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 sm:gap-4 ${alignment} ${className}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <TitleTag className="font-display text-[30px] font-semibold leading-[1.15] text-espresso min-[400px]:text-[34px] md:text-[44px]">
        {title}
      </TitleTag>
      {description ? <p className="text-[15.5px] leading-relaxed text-body sm:text-[17px]">{description}</p> : null}
    </Reveal>
  );
}
