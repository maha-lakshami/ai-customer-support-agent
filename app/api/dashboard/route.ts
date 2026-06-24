import { NextResponse } from "next/server";
import { refundLogs } from "@/data/refundLogs";

export async function GET() {
  return NextResponse.json(refundLogs);
}