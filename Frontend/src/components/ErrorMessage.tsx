import { type PropsWithChildren } from "react";

export default function ErrorMessage({ children }: PropsWithChildren) {
    return (
        <div className="bg-red-500 text-white text-center p-2 text-xl font-semibold">
            {children}
        </div>
    );
}
