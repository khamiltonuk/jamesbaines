import Image from "next/image";

export default function Thumbnail({ thumbnail }) {
  return (
    <Image
      alt={thumbnail.title}
      src={`${thumbnail.url}?fit=thumb&w=982&h=552`}
      width={491}
      height={276}
      sizes="(max-width: 768px) 100vw, 491px"
      unoptimized
    />
  );
}
