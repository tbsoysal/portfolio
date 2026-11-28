import Image from "next/image";
import { Skill } from "@/app/types/Types";

export default function SkillCard({ icon, label }: Skill) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 md:gap-3 bg-white rounded-2xl shadow-sm p-4 md:p-5 max-w-full">
      <Image
        src={icon}
        alt={label}
        width={48}
        height={48}
        className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 object-contain"
      />
      <h3 className="font-semibold text-label md:text-label-md lg:text-label-lg text-center text-text-primary">
        {label}
      </h3>
    </div>
  );
}
