
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/layout";
import Link from "next/link";
import { error } from "console";
import { VIDEOS } from "@app/(formations-layout)/formations/data";
import { Skeleton } from "@/components/ui/skeleton";

export default async function Loading() {

  return(
    <PageLayout>
        <Card>
            <CardHeader>
                <CardTitle>
                    <Skeleton className="h-10 w-full">Video</Skeleton>
                </CardTitle>
            </CardHeader>
            <CardFooter>
                <Skeleton className="h-8 w-16" />
            </CardFooter>
        </Card>
    </PageLayout>
  );
}