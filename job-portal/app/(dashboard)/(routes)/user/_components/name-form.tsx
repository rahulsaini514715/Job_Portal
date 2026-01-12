"use client"

import Box from "@/components/box";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UserProfile } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Pencil, UserCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { on } from "node:stream";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {z} from "zod";

interface NameFormProps{
    initialData : UserProfile | null
    userId : string
}

const formSchema = z.object({
    fullName: z.string().min(1, {message : "fullName is required"}),
}) ;


const NameForm=({initialData, userId} : NameFormProps)=> {
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver : zodResolver(formSchema),
        defaultValues : {
            fullName : initialData?.fullName || ""
        }
    })

    const {isSubmitting, isValid} = form.formState

    const onSubmit = async(values : z.infer<typeof formSchema>)=>{
      try{
        const response = await axios.patch(`/api/users/${userId}`,values);
        toast.success("Profile successfully")
        toggleEditing();
        router.refresh();
      }catch(error){
        toast.error("Something went wrong");
      }
    }

    const toggleEditing = ()=> setIsEditing(current => !current)
  return (
    <Box>
        {!isEditing && (
            <div className={cn("text-lg mt-2 flex items-center gap-2", !initialData?.fullName && "text-neutral-500 italic")}>
                 <UserCircle className="w-4 h-4 mr-2 mt-1"/>
                 {initialData?.fullName ? initialData.fullName : "No Full Name..."}
            </div>
        )}

        
            {isEditing && (
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2 flex-1">
                   <FormField 
                        control={form.control}
                        name="fullName"
                        render={({ field }) => {
                          return (
                            <FormItem className="w-full">
                              <FormControl>
                                <Input 
                                  disabled={isSubmitting}
                                  placeholder="e.g 'Vetrivel Ravi'"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          );
                        }}
                      />
                      <div className="flex items-center gap-x-2">
                        <Button disabled={!isValid || isSubmitting } type="submit">
                          Save
                        </Button>
                      </div>
                </form>
            </Form>
        )}
       
       <Button onClick={toggleEditing} variant={"ghost"}>
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
             <Pencil className="h-4 w-4 mr-2"/>
             Edit
            </>
          )}
       </Button>
    </Box>
  )
}

export default NameForm













