import { redirect } from "next/navigation";
import { tools } from "@/data/tools";

export default function ToolsPage() {
  redirect(tools[0].href);
}
