import { error } from "console";
import { createSafeActionClient } from "next-safe-action";
export class SafeError extends Error {
    constructor(error: string){
        super(error);
    }
 }
//middleware
//server error
//appel coté client 
//type safe des parametres
export const actionClient = createSafeActionClient({
    handleServerError : (error => {
        if (error instanceof SafeError){
            return error.message;
        }
        return "Something went wrong"
    })
});