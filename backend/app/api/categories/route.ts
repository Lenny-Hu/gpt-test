import { NextResponse } from "next/server";

const categories = ["餐饮", "交通", "住房", "娱乐", "工作收入", "理财"];

export const GET = async () => NextResponse.json({ data: categories });
