import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 링크 주소는 아직 더미 값입니다. 실제 주소로 바꿔 주세요.
const profile = {
  name: "Gi",
  bio: "넥스트 레벨 수장",
  imageSrc: "/profile.png",
};

const links = [
  { title: "Instagram", url: "https://www.instagram.com/" },
  { title: "Blog", url: "https://example.com/" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-12">
      <Profile {...profile} />
      <ul className="mt-8 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
