'use client'
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type SelectStarProps = {
  star: number;
  setNewStar : (star: number) => void;
};

export const SelectStar = ({ star, setNewStar }: SelectStarProps) => {
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  return (
    <div className="flex items-center gap-1"
         onMouseLeave={() => {
            setHoverIndex(null);
          }}>
        
      {Array.from({ length: 5 }).map((_, i) => {
        const isFilled = i < star;
        const isNewFilled = hoverIndex ? i < hoverIndex : null ;
        return (
          <button
          key={i}
          onClick={() => {
            setNewStar(i + 1);
          }}
          onMouseEnter={()=>{
            setHoverIndex(i);
          }}
          
          >
            <Star
              className={cn("text-yellow-400 cursor-pointer", {
                "fill-yellow-400": isFilled,
                "-translate-y-0.5 fill-orange-400 text-orange-400": isNewFilled,
              })}
              style = {{
                transitionDelay: `${i * 0.1}s`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
};
