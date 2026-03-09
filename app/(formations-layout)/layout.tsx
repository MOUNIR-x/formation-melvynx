import { PageLayout } from "@/layout";
import { PropsWithChildren } from "react";
import Link from "next/link";

export default function Layout (props : PropsWithChildren){
    return(
        <PageLayout>
            <div>
                <header className="border-b -mx-4 pb-2 px-4">
                    <Link href="/formations" className="font-bold">
                        /formations
                    </Link>
                </header>
                {props.children}
            </div>
        </PageLayout>
    )
}