import { NextResponse } from "next/server";
import { processRefund } from "@/lib/refundAgent";
import { refundLogs } from "@/data/refundLogs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId } = body;

    const result = await processRefund(orderId);

    refundLogs.unshift({
      orderId,
      approved: result.approved,
      reason: result.reason,
      timestamp: new Date().toLocaleTimeString(),
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        approved: false,
        reason: "Server Error",
      },
      { status: 500 }
    );
  }
}