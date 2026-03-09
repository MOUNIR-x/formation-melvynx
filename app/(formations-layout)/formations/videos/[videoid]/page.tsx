
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/layout";
import Link from "next/link";
import { VIDEOS } from "../../data";
import { error } from "console";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export async function generateStaticParams() {
  const videos = VIDEOS;
  return videos.map((video) => ({
    videoid: video.id,
  }));
}

type PageProps = {
  params: Promise<{ videoid: string }>;
};
export const generateMetadata= async (props: 
  PageProps):Promise<Metadata>=>{
    const params = await props.params;
    const video = VIDEOS.find ((video)=>video.id === params.videoid);
    return {
      title: `Video: ${video?.title}`,
  
    };
  }

export default async function Page(props: {
  params: Promise<{ videoid: string }>;
}) {
    //Server component
  const params = await props.params;
    // Recupération de la video qui correspond au parametre de l'url
  const video = VIDEOS.find((item) => item.id === params.videoid.trim());
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (!video) {
    notFound();
  }
  return(
    <PageLayout>
        <Card>
            <CardHeader>
                <CardTitle>{video?.title} </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <ul>
                    {video?.lessons.map((lesson) => (
                        <li key={lesson.title}>
                            <Link href={`/formations/videos/${video.id}/lessons/${lesson.id}`}>{lesson.title}</Link>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Link href="/formations">Back</Link>
            </CardFooter>
        </Card>
    </PageLayout>
  );
}