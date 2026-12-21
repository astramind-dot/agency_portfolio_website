import { getPublicCollection } from "@/lib/public-collection-api";

export function GET() {
  return getPublicCollection("process-steps");
}
