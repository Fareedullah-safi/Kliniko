// app/api/messages/route.js
import { requireEditPermission } from "@/Lib/AdminPermission/adminPermissions";
import { getAdminSession } from "@/Lib/getAllCookies/getAdminSession";
import connectDB from "@/Lib/mongoDB";
import Message from "@/Models/Kliniko/Message";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ADMIN_ROLES = new Set(["super-admin", "admin", "editor", "viewer"]);

function send(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store, max-age=0" },
  });
}

// 1. GET — Read messages (Admin Only)
export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session?.uid || !ADMIN_ROLES.has(session.role)) {
      return send({ success: false, message: "Unauthorized access." }, 401);
    }

    await connectDB();
    const messages = await Message.find({}).sort({ createdAt: -1 }).lean();

    return send({ success: true, messages });
  } catch (error) {
    console.error("Messages GET error:", error);
    return send({ success: false, message: "Failed to load messages." }, 500);
  }
}

// 2. POST — Submit message (Public from Contact Page)
export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, service, message } = body;

    if (!firstName || !lastName || !email || !message) {
      return send(
        { success: false, message: "All required fields must be filled." },
        400,
      );
    }

    await connectDB();
    const newMessage = await Message.create({
      firstName,
      lastName,
      email,
      service: service || "General Consultation",
      message,
    });

    return send(
      {
        success: true,
        message: "Message sent successfully.",
        data: newMessage,
      },
      201,
    );
  } catch (error) {
    console.error("Messages POST error:", error);
    return send({ success: false, message: "Unable to submit message." }, 500);
  }
}

// 3. DELETE — Remove message by ID (Requires Edit Permission)
export async function DELETE(request) {
  try {
    const permission = await requireEditPermission();
    if (!permission.authorized) {
      return permission.response;
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return send({ success: false, message: "Message ID is required." }, 400);
    }

    await connectDB();
    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return send({ success: false, message: "Message not found." }, 404);
    }

    return send({ success: true, message: "Message deleted successfully." });
  } catch (error) {
    console.error("Messages DELETE error:", error);
    return send({ success: false, message: "Failed to delete message." }, 500);
  }
}
