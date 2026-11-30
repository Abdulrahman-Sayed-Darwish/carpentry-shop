import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { RouterProvider } from "react-router";
import { queryClient } from "@/api/queryClient";
import AuthInitializer from "@/components/common/AuthInitializer";
import { router } from "@/routes/AppRoutes";

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthInitializer />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </HelmetProvider>
  );
}
