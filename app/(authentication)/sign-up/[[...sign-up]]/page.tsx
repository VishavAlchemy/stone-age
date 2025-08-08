import { SignUp } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#272727]">
      <div className="w-full max-w-md px-4 flex flex-col items-center justify-center">  
        <div className="text-center mb-8">
            <Image src="/logo.svg" alt="Saga" width={100} height={100} className="w-10 h-10" />
        </div>
        
        <div className="bg-transparent">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: 
                  "bg-[#FF3300] hover:bg-[#FF3300]/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl",
                card: "bg-transparent shadow-none",
                headerTitle: "text-white text-2xl font-bold",
                headerSubtitle: "text-gray-300",
                socialButtonsBlockButton: 
                  "bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200",
                formFieldInput: 
                  "bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#FF3300] focus:border-transparent",
                formFieldLabel: "text-white font-medium",
                footerActionLink: "text-[#FF3300] hover:text-[#FF3300]/80 font-medium",
                dividerLine: "bg-gray-600",
                dividerText: "text-gray-300",
                formResendCodeLink: "text-[#FF3300] hover:text-[#FF3300]/80 font-medium",
                formFieldAction: "text-[#FF3300] hover:text-[#FF3300]/80 font-medium",
                identityPreviewText: "text-white",
                identityPreviewEditButton: "text-[#FF3300] hover:text-[#FF3300]/80",
                modalBackdrop: "bg-black/50 backdrop-blur-sm",
                modalContent: "bg-gray-800/90 backdrop-blur-lg border border-gray-600 rounded-2xl",
                pageScrollBox: "bg-transparent",
                navbar: "hidden",
                footer: "hidden"
              },
              layout: {
                socialButtonsPlacement: "bottom",
                showOptionalFields: false,
                logoPlacement: "none"
              }
            }}
          />
        </div>
        
        <div className="text-center mt-6">
          <p className="text-gray-400 text-sm">
            Don't have an account?{" "}
            <Link href="/sign-up" className="text-[#FF3300] hover:text-[#FF3300]/80 font-medium transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}   