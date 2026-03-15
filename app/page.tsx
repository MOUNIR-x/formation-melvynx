
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/theme-toggle";
import { PageLayout } from "@/layout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { UpdateTitleForm } from "./(formations-layout)/courses/edit-title";
import { SelectStar } from "./(formations-layout)/courses/select-star";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { revalidatePath } from "next/cache";
import { X } from "lucide-react";
import { ReviewForm } from "./review-form";

export default async function Home() {

  const reviews = await prisma.review.findMany();

  const changeStar = async (reviewId:string, star: number) => {
    "use server";

    await new Promise((resolve) => setTimeout(resolve, 1000));
    await prisma.review.update({
        where: {
            id: reviewId
        },
        data: {
            star:star,
        }
    });
    revalidatePath("/courses")
  };
  const changeName = async (reviewId:string, name: string) => {
    "use server";
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await prisma.review.update({
        where: {
            id: reviewId
        },
        data: {
            name:name,
        }
    });
    revalidatePath("/courses")
  }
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
      <div className="flex flex-col gap-4 ">
            
                {reviews.map((review)=>(
                    <Card key={review.id} className="relative border-2">
                      <div className="absolute right-4 top-4">
                        <form>
                          <Button formAction={async()=>{
                            "use server";

                            await prisma.review.delete({
                              where: {
                                id: review.id
                              }
                            });
                            revalidatePath("/courses");
                          }}  size="sm" variant="outline">
                            <X/>
                          </Button>
                        </form>
                      </div>
                        <CardHeader >
                            <SelectStar onStarChange={changeStar.bind(null, review.id)} star={review.star}/>
                            <UpdateTitleForm
                                onTitleChange={changeName.bind(null , review.id)}
                                className="text-lg font-bold" 
                                >
                                     {review.name}
                            </UpdateTitleForm>
                        </CardHeader>
                        <CardContent>
                            <p>{review.review}</p>
                        </CardContent>
                    </Card>
                ))}
        </div>
        <Card className="px-4">
          <ReviewForm />
        </Card>
                 
    </PageLayout>
  );
}
