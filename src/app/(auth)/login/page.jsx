import { safeNext } from "@/lib/validate";
import LoginPage from "./LoginClient";

export const metadata = { title: "Sign in" };

export default async function Page({ searchParams }) {
  return <LoginPage next={safeNext((await searchParams).next)} />;
}
