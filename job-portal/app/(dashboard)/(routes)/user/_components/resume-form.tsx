// "use client";

// import AttachmentsUploads from "@/components/attachments-upload";
// import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormMessage,
// } from "@/components/ui/form";
// import { Job, Resumes, UserProfile } from "@/lib/generated/prisma";
// import { zodResolver } from "@hookform/resolvers/zod";
// import axios from "axios";
// import { File, Pencil, X } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useMemo, useState } from "react";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import { z } from "zod";

// /* ---------------- Types ---------------- */

// type Attachment = {
//   url: string;
//   name: string;
// };

// interface ResumeFormProps {
//   initialData: (UserProfile & {resumes : Resumes[]}) | null
//   userId: string;
// }

// /* ---------------- Schema ---------------- */

// const formSchema = z.object({
//   attachment: z
//     .object({
//       url: z.string(),
//       name: z.string(),
//     })
//     .array(),
// });

// /* ---------------- Component ---------------- */

// const ResumeForm = ({ initialData, userId }: ResumeFormProps) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const router = useRouter();

 
//   const form = useForm<z.infer<typeof formSchema>>();

//   const { isSubmitting, isValid } = form.formState;

//   const toggleEditing = () => setIsEditing((prev) => !prev);

//   const onSubmit = async (values: z.infer<typeof formSchema>) => {
//     try {
//       await axios.patch(`/api/users/${userId}/`, values);
//       toast.success("Updated successfully");
//       toggleEditing();
//       router.refresh();
//     } catch {
//       toast.error("Something went wrong");
//     }
//   };

//   /* ---- Delete single attachment ---- */
//   const onDelete = async (resume: Resumes) => {
//     try {
//       const updated = initialAttachments.filter((file) => file.url !== url);

//       await axios.patch(`/api/users/${userId}`, { attachment: updated });

//       toast.success("File removed");
//       router.refresh();
//     } catch {
//       toast.error("Failed to delete file");
//     }
//   };

//   return (
//     <div className="mt-6 border flex-1 w-full rounded-md p-4">
//       <div className="font-medium flex items-center justify-between">
//         Your Resume
//         <Button onClick={toggleEditing} variant="ghost">
//           {isEditing ? (
//             "Cancel"
//           ) : (
//             <>
//               <Pencil className="w-4 h-4 mr-2" />
//               Edit
//             </>
//           )}
//         </Button>
//       </div>

//       {/* -------- DISPLAY MODE -------- */}
//       {!isEditing && ( 
//         <>
          
//           {initialData?.resumes.map((file) => (
//             <div
//               key={file.url}
//               className="p-3 mt-2 w-full bg-purple-100 border-purple-200 border text-purple-700 rounded-md flex items-center"
//             >
//               <File className="w-4 h-4 mr-2" />
//               <a
//                 href={file.url}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-xs w-full truncate"
//               >
//                 {file.name}
//               </a>
//               <button onClick={() => onDelete(file.url)}>
//                 <X className="w-4 h-4 text-red-500 ml-2" />
//               </button>
//             </div>
//           ))}
//         </>
//       )}

//       {/* -------- EDIT MODE -------- */}
//       {isEditing && (
//         <Form {...form}>
//           <form
//             onSubmit={form.handleSubmit(onSubmit)}
//             className="space-y-4 mt-4"
//           >
//             <FormField
//               control={form.control}
//               name="attachment"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormControl>
//                     <AttachmentsUploads
//                       value={field.value}
//                       disabled={isSubmitting}
//                       onChange={(val) => field.onChange(val)}
//                       onRemove={() => field.onChange([])}
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <Button disabled={!isValid || isSubmitting} type="submit">
//               Save
//             </Button>
//           </form>
//         </Form>
//       )}
//     </div>
//   );
// };

// export default ResumeForm;




"use client";

import AttachmentsUploads from "@/components/attachments-upload";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Resumes, UserProfile } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";
import axios from "axios";
import { File, Loader2, Pencil, ShieldCheck, ShieldX, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

/* ---------------- Types ---------------- */

type Attachment = {
  url: string;
  name: string;
};

interface ResumeFormProps {
  initialData: (UserProfile & { resumes: Resumes[] }) | null;
  userId: string;
}

/* ---------------- Schema ---------------- */

const formSchema = z.object({
  attachment: z
    .object({
      url: z.string(),
      name: z.string(),
    })
    .array(),
});

/* ---------------- Component ---------------- */

const ResumeForm = ({ initialData, userId }: ResumeFormProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isActiveResumeId, setIsActiveResumeId] = useState<string | null>(null)
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      attachment: [],
    },
  });

  const { isSubmitting, isValid } = form.formState;

  const toggleEditing = () => setIsEditing((prev) => !prev);

  /* -------- Upload resumes -------- */
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
  try {
    for (const file of values.attachment) {
      await axios.post(`/api/users/${userId}/resumes`, {
        name: file.name,
        url: file.url,
      });
    }

    toast.success("Resumes uploaded");
    toggleEditing();
    router.refresh();
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong");
  }
};


  /* -------- Delete resume -------- */
  const onDelete = async (resumeId: string) => {
  try {
    if(initialData?.activeResumeId === resumeId){
      toast.error("Can't Delete the active resume")
      return ;
    }
    await axios.delete(`/api/users/${userId}/resumes/${resumeId}`);
    toast.success("File removed");
    router.refresh();
  } catch (error) {
    console.error(error);
    toast.error("Failed to delete file");
  }
};

const setActiveResumeId = async(resumeId : string)=>{
  setIsActiveResumeId(resumeId)
  try {
    const response = await axios.patch(`/api/users/${userId}`,{
      activeResumeId : resumeId
    });
    toast.success("Rsume Activated");
    router.refresh();
    
  } catch (error) {
    console.error(error);
    toast.error("Something is wrong");
  }finally{
    setIsActiveResumeId(null)
  }
}


  return (
    <div className="mt-6 border flex-1 w-full rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Your Resume
        <Button onClick={toggleEditing} variant="ghost">
          {isEditing ? (
            "Cancel"
          ) : (
            <>
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </>
          )}
        </Button>
      </div>

      {/* -------- DISPLAY MODE -------- */}
      {!isEditing && (
  <>
    {initialData?.resumes.length === 0 && (
      <p className="text-sm text-muted-foreground mt-2">
        No resume uploaded yet.
      </p>
    )}

    {initialData?.resumes.map((file) => (
      <div key={file.id} className="grid grid-cols-10 gap-2">
        <div className="p-3 mt-2 w-full bg-purple-100 border-purple-200 border text-purple-700 rounded-md flex items-center col-span-8">
          <File className="w-4 h-4 mr-2" />
          <a
            href={file.url}
            target="_blank"
            rel="noreferrer"
            className="text-xs w-full truncate"
          >
            {file.name}
          </a>
          <button onClick={() => onDelete(file.id)}>
            <X className="w-4 h-4 text-red-500 ml-2" />
          </button>
        </div>

        <div className="col-span-2 flex items-center justify-start gap-2 mt-1" >
            {isActiveResumeId === file.id ? <>
              <div className="flex items-center justify-center w-full">
                 <Loader2 className="w-4 h-4 animate-spin"/>
              </div>
            </> : <>
              <Button variant={"ghost"} 
                 className={cn("flex items-center justify-center",initialData.activeResumeId === file.id ? "text-emerald-500" : "text-red-500")}
                 onClick={()=> setActiveResumeId(file.id)}
              >
                 <p>{initialData.activeResumeId === file.id ? "Live" : "Activate"}</p>

                 {initialData.activeResumeId === file.id ? (
                    <ShieldCheck className="w-4 h-4 ml-2"/>
                 ): (
                    <ShieldX className="w-4 h-4 ml-2"/>
                 )}
              </Button>
            </>}
        </div>
      </div>
    ))}
  </>
)}

      {/* -------- EDIT MODE -------- */}
      {isEditing && (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 mt-4"
          >
            <FormField
              control={form.control}
              name="attachment"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <AttachmentsUploads
                      value={field.value}
                      disabled={isSubmitting}
                      onChange={field.onChange}
                      onRemove={() => field.onChange([])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={!isValid || isSubmitting} type="submit">
              Save
            </Button>
          </form>
        </Form>
      )}
    </div>
  );
};

export default ResumeForm;



