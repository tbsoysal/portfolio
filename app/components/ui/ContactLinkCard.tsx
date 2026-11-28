import Button from "./Button";
import { ContactLinkCardProps } from "@/app/types/Types";

export default function ContactLinkCard({
  title,
  handle,
  buttonLabel,
  href,
}: ContactLinkCardProps) {
  return (
    <div className="flex-1 min-w-[260px] max-w-sm bg-white rounded-3xl p-4 flex flex-col justify-between shadow-sm border border-transparent hover:border-gray-100 transition-all text-center gap-4">
      {/* Left Text Content */}
      <div className="flex flex-col gap-2">
        <h3 className="text-card-title md:text-card-title-md lg:text-card-title-lg font-bold tracking-tight text-text-primary">
          {title}
        </h3>
        <p className="text-label md:text-label-md text-text-primary font-normal">
          {handle}
        </p>
      </div>

      {/* Right Action Button */}
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className="w-auto cursor-default sm:w-auto"
      >
        {/* Uses variant="secondary" for the outlined shape shown in the image */}
        <Button variant="primary" label={buttonLabel} className="p-2" />
      </a>
    </div>
  );
}
