import { redirect } from "next/navigation";

// the site starts in English: / redirects to /en on the server (307)
export default function Index() {
  redirect("/en");
}
