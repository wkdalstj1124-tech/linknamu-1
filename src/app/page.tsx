import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
const profile = {
  name: "홍길동",
  bio: "안녕하세요, 링크나무에 오신 것을 환영합니다.",
  imageSrc: "/profile.svg",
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
