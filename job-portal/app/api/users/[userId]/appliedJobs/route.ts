// import { UserProfile } from './../../../../lib/generated/prisma/index.d';
// import { values } from 'lodash';
// import { db } from "@/lib/db";
// import { auth } from "@clerk/nextjs/server";
// import { NextResponse } from "next/server";

// export const PATCH = async (req: Request) => {

//   try {
//     const { userId } = await auth();

//     const values = await req.json();

//     if (!userId) return new NextResponse("Unauthorized", { status: 401 });

//     let profile = await db.userProfile.findUnique({
//         where : {
//             userId,
//         },
//     })

//     let userProfile

//     if(profile){
//         userProfile = await db.userProfile.update({
//             where : {
//                 userId
//             },
//             data : {
//                 ...values
//             }
//         })
//     }else{
//         userProfile = await db.userProfile.create({
//             data : {
//                 userId,
//                 ...values
//             }
//         })
//     }

//     return NextResponse.json(userProfile);
//   } catch (error) {
//     console.error("[JOB_PATCH]", error);
//     return new NextResponse("Internal Server Error", { status: 500 });
//   }
// };

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const PATCH = async (req: Request) => {
  try {
    const { userId } = await auth();
    const jobId = await req.text();

    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    if (!jobId) return new NextResponse("Job id is missing", { status: 401 });

    let profile = await db.userProfile.findUnique({ where: { userId } });

    if (!profile)
      return new NextResponse("User Profile Not Found", { status: 401 });

    const updatedProfile = await db.userProfile.update({
      where: {
        userId,
      },
      data: {
        appliedJobs: {
          push: { jobId },
        },
      },
    });

    return NextResponse.json(updatedProfile);
  } catch (error) {
    console.error("[JOB_APPLIED_JOB_PATCH]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
};
