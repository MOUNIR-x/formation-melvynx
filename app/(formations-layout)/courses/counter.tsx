"use client"

import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <Button onClick={() => setCount(count + 1)}>{count}</Button>
        </div>
    );
}