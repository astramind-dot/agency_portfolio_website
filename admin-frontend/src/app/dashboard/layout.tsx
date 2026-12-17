import { AuthGuard } from "@/components/AuthGuard";
import { Sidebar } from "@/components/Sidebar";
import { ToastProvider } from "@/components/Toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <ToastProvider>
        <div className="min-h-screen bg-background">
          <Sidebar />
          <div className="md:pl-60">{children}</div>
        </div>
      </ToastProvider>
    </AuthGuard>
  );
}
