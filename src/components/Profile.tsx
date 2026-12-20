import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function Profile({ name, bio, imageSrc }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageSrc}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        className="h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-2 text-sm opacity-70">{bio}</p>
    </header>
  );
}
