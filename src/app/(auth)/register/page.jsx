import { safeNext } from "@/lib/validate";
import RegisterPage from "./RegisterClient";

export const metadata = { title: "Create an account" };

export default async function Page({ searchParams }) {
  return <RegisterPage next={safeNext((await searchParams).next)} />;
}
