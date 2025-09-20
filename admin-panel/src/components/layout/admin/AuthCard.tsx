import { ReactNode } from "react";

export default function AuthCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-8 w-full">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        {title}
      </h1>
      {children}
    </div>
  );
}
