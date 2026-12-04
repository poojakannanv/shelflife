import { APP_NAME } from "@shelflife/shared";

export function GET() {
  return Response.json({ status: "ok", service: `${APP_NAME} API` });
}
