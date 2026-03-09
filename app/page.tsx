import { ModeToggle } from "@/components/ui/theme-toggle";
import { PageLayout } from "@/layout";
import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  return (
    <PageLayout>
      <h1> Learn Nextjs</h1>
      <Link 
        href="/formations"
        className="text-indigo-500 underline"
        >
        Plan de formation
      </Link>
      <ModeToggle/>
                 
    </PageLayout>
  );
}
