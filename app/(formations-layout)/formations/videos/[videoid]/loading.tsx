import { Skeleton } from "@/components/ui/skeleton";

export default function Loading (){
    return(
        <div>
            <header className="border-b -mx-4 items-center gap-2 pb-2 mb-4">
                <Skeleton className="w-24 h-10"></Skeleton>
            </header>
            <Skeleton className="w-24 h-24"></Skeleton>
        </div>
    )
}