export interface Lesson {
    id: string;
    title : string ; 
    description : string;
}

export interface Video {
    id : string;
    title: string;
    lessons: Lesson[];
}
export const VIDEOS: Video[] = [{
    id: "video-1",
    title: "Fundamentals",
    lessons: [
        {
        id: "video-1-lesson-1",
        title: "introduction to Next.js",
        description: "Step-by-step"
        },
        { 
        id: "video-1-lesson-2",
        title: "introduction to Next.js",
        description: "Step-by-step"
        }
    ]
},
{
    id: "video-2",
    title: "Server Components + Prisma",
    lessons: [
        {
        id: "video-2-lesson-2",
        title: "introduction to Next.js",
        description: "Overview"
        },
        { 
        id: "video-2-lesson-3",
        title: "introduction to Next.js",
        description: "Step-by-step"
        }
    ]
},
{
    id: "video-3",
    title: "Server Function + Mutation  ",
    lessons: [
        {
        id: "video-3-lesson-3",
        title: "introduction to Next.js",
        description: "Overview"
        },
        { 
        id: "video-3-lesson-4",
        title: "introduction to Next.js",
        description: "Step-by-step"
        }
    ]
}
]