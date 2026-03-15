
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card copy";
import { Counter } from "./counter";
import { userAgent } from "next/server";
import { headers } from "next/dist/server/request/headers";
import { prisma } from "@/lib/prisma";
import { Star } from "lucide-react";
import { SelectStar } from "./select-star";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { UpdateTitleForm } from "./edit-title";



export default  async function Page(){
    const userAgentList= userAgent({
        headers: await headers(),
    });

    const reviews = await prisma.review.findMany();
    // Server function
    const setReviewStar = async (reviewId:string, star: number) => {
        "use server"
        await prisma.review.update({
            where: {
                id: reviewId
            },
            data: {
                star
            }
        });
        revalidatePath("/courses")
    };
    const setReviewName = async (reviewId:string, name: string) => {
        "use server"
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if(name==="error"){
            revalidatePath("/courses")
        }
        await prisma.review.update({
            where: {
                id: reviewId
            },
            data: {
                name: name
            }
        });
        revalidatePath("/courses")
    };
    return (
        <Card>
            <CardHeader>
                <CardTitle>Courses ! </CardTitle>
                <CardDescription> {userAgentList.browser.name} </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                {reviews.map((review)=>(
                    <Card key={review.id} className="border-2">
                        <CardHeader >
                            <SelectStar onStarChange={setReviewStar.bind(null, review.id)} star={review.star}  />
                            <UpdateTitleForm
                                className="text-lg font-bold" 
                                setTitle={setReviewName.bind(null, review.id)}>
                                     {review.name}
                            </UpdateTitleForm>
                        </CardHeader>
                        <CardContent>
                            <p>{review.review}</p>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
    )
}




