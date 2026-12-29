import UserContextProvider from "@/app/(site)/(Context)/Context";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserContextProvider>{children}</UserContextProvider>;
}
