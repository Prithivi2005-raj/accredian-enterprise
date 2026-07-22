import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("New Lead Received:");
    console.log(body);

    return NextResponse.json({
      success: true,
      message: "Thank you! Our team will contact you soon.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}