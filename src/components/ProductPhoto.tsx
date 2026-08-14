import Image from "next/image";

export default function ProductPhoto({
  src,
  name,
  brand,
  className,
  sizes,
  priority,
}: {
  src: string;
  name: string;
  brand: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className ?? ""}`}>
      <Image
        src={src}
        alt={`${brand} ${name}`}
        fill
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 25vw, 50vw"}
        className="object-cover"
      />
    </div>
  );
}
