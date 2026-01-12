import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const DELETE = async (
  req: Request,
  { params }: { params: Promise<{ userId: string; resumeId: string }> }
) => {
  try {
    const { userId } = await auth();
    const { resumeId, userId: paramUserId } = await params;

    if (!userId) return new NextResponse("Unauthorized", { status: 401 });
    if (userId !== paramUserId)
      return new NextResponse("Unauthorized", { status: 401 });

    const resume = await db.resumes.findFirst({
      where: { id: resumeId, userProfileId: userId },
    });

    if (!resume) return new NextResponse("Resume not found", { status: 404 });

    await db.resumes.delete({
      where: { id: resumeId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[RESUME_DELETE]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
};
