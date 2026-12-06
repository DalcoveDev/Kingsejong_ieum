import type { Profile } from "@/lib/types";

const tones: Record<string, string> = {
  blue: "bg-[#E8F0F9] text-sejong border-[#C9D9EC]",
  red: "bg-[#F7E8EC] text-red border-[#E8C9D1]",
  gold: "bg-[#FBF1DC] text-[#8A6416] border-[#E9D7AE]",
  green: "bg-[#E7F2EC] text-[#2F6B4F] border-[#C9E0D3]",
  violet: "bg-[#EFEAF7] text-[#5B4A8A] border-[#D8CEEC]",
};

const sizes: Record<string, string> = {
  xs: "h-7 w-7 text-[0.62rem]",
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl",
};

export function Avatar({
  profile,
  size = "md",
  className = "",
}: {
  profile: Pick<Profile, "name" | "initials" | "avatarTone">;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const tone = tones[profile.avatarTone] ?? tones.blue;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border font-semibold tracking-wide ${tone} ${sizes[size]} ${className}`}
      aria-hidden="true"
      title={profile.name}
    >
      {profile.initials}
    </span>
  );
}
