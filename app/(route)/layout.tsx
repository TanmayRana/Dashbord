// import DashboardProvider from "@/components/dashboard/DashboardProvider";

import DashboardProvider from "@/components/pageComponents/DashboardProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardProvider>{children}</DashboardProvider>;
}
