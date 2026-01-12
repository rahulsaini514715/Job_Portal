import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const { userId } = await auth();
    const { name, url } = await req.json();

    if (!userId) return new NextResponse("Unauthorized", { status: 401 });
    if (!name || !url) return new NextResponse("Missing fields", { status: 400 });

    const resume = await db.resumes.create({
      data: {
        name,
        url,
        userProfileId: userId,
      },
    });

    return NextResponse.json(resume);
  } catch (error) {
    console.log(`[RESUME_POST]:`, error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
};

