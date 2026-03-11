"use client";

import { useSignIn } from "@clerk/nextjs/legacy";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function SignInPage() {
    const { isLoaded, signIn, setActive } = useSignIn();
    const router = useRouter();

    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoaded) return;
        setError("");

        try {
            const result = await signIn.create({
                identifier: emailAddress,
                password,
            });

            if (result.status === "complete") {
                await setActive({ session: result.createdSessionId });
                router.push("/");
            } else {
                console.log(result);
                setError("Sign in requires further verification.");
            }
        } catch (err: any) {
            if (err.errors && err.errors.length > 0) {
                setError(err.errors[0].message);
            } else {
                setError("An error occurred during sign in.");
            }
        }
    };

    const loginWithGoogle = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (!signIn) return;
        setError("");
        try {
            await signIn.authenticateWithRedirect({
                strategy: "oauth_google",
                redirectUrl: "/sso-callback",
                redirectUrlComplete: "/",
            });
        } catch (err: any) {
            console.error("Clerk Google OAuth Error:", err);
            // Clerk throws an error if it redirects, which is expected. We only set error if it's a real failure
            if (err.errors) {
               setError(err.errors?.[0]?.message || "Google sign in failed.");
            }
        }
    };

    const loginWithFacebook = async () => {
        if (!signIn) return;
        setError("");
        try {
            await signIn.authenticateWithRedirect({
                strategy: "oauth_facebook",
                redirectUrl: "/sso-callback",
                redirectUrlComplete: "/",
            });
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "Facebook sign in failed.");
        }
    };

    return (
        <div
            className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-12 font-sans bg-[#f8f6f6] dark:bg-[#221610]"
            style={{
                backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDC9jNcCGc1uf7X2XPK1lScPxuyr1d4Rz6RAwOTng4j-kJiyVr6oU0hpzG41zQySCghsRihrNMk_KjxiFDLUUFX8g-nkutY_Mczzpeiq1ahRJ9Dr9bnbkbMJP4Sj5rp-lj96xb4CoDK95SUZYiEsUPrHzHhXOVI-DlQX7nR4R9UBCBuYL56nUF_YdDKNPJaRhIFNi4dYg2VBaGoLPAnA9QAWI46Bq54Bp6pf8OMCvC67G7dy7puUx7bff9lwUn3OiR1zBYh585i1Is')",
            }}
        >
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="bg-white/10 dark:bg-[#221610]/40 backdrop-blur-[12px] border border-white/20 dark:border-[#ec5b13]/10 relative z-10 w-full max-w-[480px] rounded-xl p-8 md:p-10 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-tight mb-2">
                        Sign In
                    </h1>
                    <p className="text-white/80 text-base font-normal leading-normal text-center">
                        Welcome back! Please enter your details.
                    </p>
                </div>

                {!isLoaded && (
                    <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-yellow-100 text-sm text-center">
                        Loading authentication securely...
                    </div>
                )}

                {error && (
                    <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-100 text-sm text-center">
                        {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-medium leading-normal ml-1">
                            Email
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 text-xl flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                            </span>
                            <input
                                className="w-full h-14 pl-12 pr-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#ec5b13]/50 focus:border-[#ec5b13] transition-all"
                                placeholder="Enter your email"
                                type="email"
                                value={emailAddress}
                                onChange={(e) => setEmailAddress(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-white text-sm font-medium leading-normal">
                                Password
                            </label>
                            <a
                                className="text-[#ec5b13] text-sm font-medium hover:underline"
                                href="#"
                            >
                                Forgot Password?
                            </a>
                        </div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 text-xl flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            </span>
                            <input
                                className="w-full h-14 pl-12 pr-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#ec5b13]/50 focus:border-[#ec5b13] transition-all"
                                placeholder="Enter your password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <span
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 text-xl cursor-pointer flex items-center"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                                )}
                            </span>
                        </div>
                    </div>
                    <button
                        className="w-full h-14 bg-[#ec5b13] hover:bg-[#ec5b13]/90 text-white font-bold rounded-xl transition-all shadow-lg shadow-[#ec5b13]/20 mt-4"
                        type="submit"
                    >
                        Sign In
                    </button>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-transparent px-2 text-white/60">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            className="flex items-center justify-center h-14 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all group"
                            type="button"
                            onClick={loginWithGoogle}
                        >
                            <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.02 1.024-2.424 1.84-4.812 1.84-4.148 0-7.472-3.344-7.472-7.472s3.324-7.472 7.472-7.472c2.228 0 3.924.872 5.12 2.016l2.316-2.316c-1.936-1.844-4.524-2.924-7.436-2.924-6.236 0-11.312 5.076-11.312 11.312s5.076 11.312 11.312 11.312c3.344 0 5.86-1.096 7.82-3.152 2.024-2.024 2.652-4.88 2.652-7.232 0-.46-.036-.888-.108-1.28H12.48z"></path>
                            </svg>
                        </button>
                        <button
                            className="flex items-center justify-center h-14 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all group"
                            type="button"
                            onClick={loginWithFacebook}
                        >
                            <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V21.88C18.343 21.128 22 16.991 22 12z"></path>
                            </svg>
                        </button>
                    </div>
                    <p className="text-white/70 text-sm font-normal text-center mt-10">
                        Don&apos;t have an account?
                        <Link
                            className="text-[#ec5b13] font-bold hover:underline ml-1"
                            href="/sign-up"
                        >
                            Create Account
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
