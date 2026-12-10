import Image from "next/image"
import { cn } from "@/lib/utils"

// DUMMY: placeholder people until real member photos come from the API. 800×1200 portraits.
export const dummyPhotos = {
  man1: "/images/dummy/avatar-man1.jpg",
  man2: "/images/dummy/avatar-man2.jpg",
  man3: "/images/dummy/avatar-man3.jpg",
  woman1: "/images/dummy/avatar-woman1.jpg",
  woman2: "/images/dummy/avatar-woman2.jpg",
} as const
export type DummyPerson = keyof typeof dummyPhotos

/** Round member photo. `size` in px (rendered size, also used for the image request). */
export function AvatarPhoto({ who, size = 40, className }: { who: DummyPerson; size?: number; className?: string }) {
  return (
    <Image
      src={dummyPhotos[who]}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  )
}
