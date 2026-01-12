// import { compileThankYouEmailTemplate, sendMail } from "@/lib/mail"; 
// import { NextResponse } from "next/server";

// export const POST = async (req: Request) => {
//   const { email, fullName } = await req.json();

//   const response = await sendMail({
//     to: email,
//     name: fullName,
//     subject: "Thank you for applying",
//     body: compileThankYouEmailTemplate(fullName)
//   });

//   if (response?.messageId) {
//     return NextResponse.json("Mail Delivered", { status: 200 });
//   } else {
//     return new NextResponse("Mail not send", { status: 401 });
//   }
// };

import { compileThankYouEmailTemplate, sendMail } from "@/lib/mail";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const { email, fullName } = await req.json();

    const response = await sendMail({
      to: email,
      name: fullName,
      subject: "Thank you for applying",
      body: compileThankYouEmailTemplate(fullName),
    });

    return NextResponse.json("Mail Delivered", { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return new NextResponse("Mail not send", { status: 500 });
  }
};


