
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/layout";
import Link from "next/link";
import { error } from "console";
import { VIDEOS } from "@app/(formations-layout)/formations/data";
import { notFound } from "next/navigation";
import NotFound from "../../not-found";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

export async function generateStaticParams() {
 const videos = VIDEOS;
  const result = videos.flatMap((video) => {
    const params = video.lessons.map((lesson) => ({
      videoid: video.id,
      lessonid: lesson.id
    }));
    return params;
  }
    
  );
  return result;
}

type PageProps = {
  params: Promise<{ videoid: string ;
  lessonid: string}>;
};
export const generateMetadata= async (props: 
  PageProps):Promise<Metadata>=>{
    const params = await props.params;
    const video = VIDEOS.find ((video)=>
      video.id === params.videoid);

    if (!video) {
      notFound();
    }

    const lesson = video.lessons.find ((lesson) =>
      lesson.id === params.lessonid);
    
    return {
      title: `Video: ${video?.title} + Lesson: ${lesson?.title}`,
  
    };
  }

export default async function Page(props: {
  params: Promise<{ videoid: string , lessonid: string }>;
}) {
    //Server component
  const params = await props.params;
    // Recupération de la video qqui correspond au parametre de l'url
  const video = VIDEOS.find((item) => item.id === params.videoid.trim());
  const lesson = video?.lessons.find(lesson => lesson.id === params.lessonid.trim());
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (!video) {
    NotFound();
  }
  if (!lesson) {
    notFound();
  }
  return(
    <PageLayout>
        <Card>
            <CardHeader>
                <CardTitle>{lesson?.title}</CardTitle>
                <CardDescription>{lesson?.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                
            </CardContent>
            <CardFooter>
                <Link href={`/formations/videos/${video.id}`}>Back</Link>
            </CardFooter>
        </Card>
    </PageLayout>
  );
}