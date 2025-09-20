import Image from "next/image";

export default function SidebarIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <Image
        src="/sidebar-illustration.png"
        alt="School Illustration"
        width={500}
        height={500}
        className="object-contain"
        priority
      />
    </div>
  );
}
