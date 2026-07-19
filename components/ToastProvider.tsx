"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 5000,
        style: {
          background: "rgba(18, 21, 36, 0.95)",
          color: "#f4f4f6",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          fontFamily: "var(--font-inter)",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#10B981",
            secondary: "#090B14",
          },
        },
        error: {
          iconTheme: {
            primary: "#F97316",
            secondary: "#090B14",
          },
        },
      }}
    />
  );
}
