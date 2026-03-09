
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/layout";
import Link from "next/link";
import { error } from "console";
import { VIDEOS } from "@app/(formations-layout)/formations/data";
import { Skeleton } from "@/components/ui/skeleton";

export default async function NotFound() {
  return(
    <PageLayout>
        <Card>
            <CardHeader>
            <CardTitle>
                    404
            </CardTitle>
            <CardDescription>
                Lesson not found 
            </CardDescription>
           
            </CardHeader>
            <CardFooter>
                <Link href="/formations">Back to Formations</Link>
            </CardFooter>
        </Card>
    </PageLayout>
  );
}