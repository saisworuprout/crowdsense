import Image from "next/image";
import { ReactNode } from "react";

interface AuthLayoutProps {
    children: ReactNode;
    imageSrc: string;
}

export function AuthLayout({ children, imageSrc }: AuthLayoutProps) {
    return (
        <div className="fixed inset-0 z-[100] flex bg-white h-screen w-screen overflow-hidden">
            {/* Left Column */}
            <div className="flex w-full flex-col justify-center items-center p-8 lg:w-1/2 h-full relative">
                <div className="w-full max-w-[420px] flex flex-col items-center">

                    <div className="w-full flex justify-center mt-auto mb-auto">
                        {children}
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="absolute bottom-6 left-0 right-0 px-8 flex justify-between items-center w-full max-w-[420px] mx-auto text-xs text-gray-500">
                    <span>&copy; CrowdSense 2024</span>
                    <a href="mailto:help@crowdsense.com" className="hover:text-gray-900 transition-colors">help@crowdsense.com</a>
                </div>
            </div>

            {/* Right Column */}
            <div className="hidden lg:block lg:w-1/2 relative bg-gray-100">
                <Image
                    src={imageSrc}
                    alt="Authentication background"
                    fill
                    className="object-cover"
                    priority
                    sizes="50vw"
                />
                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
        </div>
    );
}
