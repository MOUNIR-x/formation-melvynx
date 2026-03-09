import { PageLayout } from "@/layout";
import { PropsWithChildren } from "react";
import Link from "next/link";
import { VIDEOS } from "../../data";
import { notFound } from "next/navigation";

export default async function Layout (props : PropsWithChildren<{params:
    Promise <{ videoid: string }>;
}>){

    const params = await props.params;
    await new Promise((resolve) => setTimeout(resolve, 500));
    const video = VIDEOS.find((item) => item.id === params.videoid.trim());
 
  if (!video) {
    notFound();
  }
    return(
        
            <div>
                <header className="border-b -mx-4 items-center gap-2 pb-2 mb-4">
                    <Link href={`/formations/videos/${params.videoid}`} className="font-bold">
                        /formations/videos/{params.videoid}
                    </Link>
                    {video.lessons.map(lesson =>
                        <Link href={`/formations/videos/${params.videoid}/lessons/${lesson.id}`} 
                        key={lesson.id} 
                        className="text-xs">
                            {lesson.title}
                        </Link>
                    )}
                       
                </header>
                {props.children}
            </div>
    )
}