'use client'

import { cn } from "@/lib/utils";
import { Check, Edit } from "lucide-react";
import { useOptimistic, useRef, useState, useTransition } from "react";
import { start } from "repl";

export const UpdateTitleForm = (props : {
    children: string,
    onTitleChange?:(newTitle : string) => void ,
    className?: string
})=> {
    const [isEditing, setIsEditing] = useState(false);
    const ref = useRef<HTMLInputElement>(null);
    const [isPending, startTransition] = useTransition();
    const [title, setTitle] = useOptimistic(
        props.children,
        (_, newTitle: string) => newTitle
    );
    const submit = () => {
        const newTitle = ref.current?.value;
        if(!newTitle){
            return;
        }
        setTitle(newTitle);
        startTransition(()=>{
            props.onTitleChange?.(newTitle);
        })
        setIsEditing(false);
    };
    if(isEditing){
        return (
        <div className="group items-center flex gap-2">
            <input 
                ref={ref}
                className={cn(props.className)}
                defaultValue={title}
                style={{
                    fieldSizing:"content"
                }}
                onKeyDown={event => {
                    if (event.key == "Enter"){
                        submit();
                    }
                }}
                ></input>
            <button 
                className="group-hover:opacity-100 opacity-0 p-3 bg-accent"
                onClick={()=>{
                    submit();
                }}
            >
                <Check size={16}/>
            </button>
        </div>
    )
    }
    return (
        <div className="group items-center flex gap-2">
            <p className={cn(props.className,{
                "animate-pulse": isPending,
            })}
            >
                {title}</p>
            <button 
                className="group-hover:opacity-100 opacity-0 p-3 bg-accent"
                onClick={()=>{
                    setIsEditing(true);
                    setTimeout(()=>{
                        ref.current?.focus();
                    }, 1);
                }}
            >
                <Edit size={16}/>
            </button>
        </div>
    )
}
