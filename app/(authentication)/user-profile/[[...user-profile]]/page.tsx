import { UserProfile } from "@clerk/nextjs";

export default function UserProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
          <p className="text-slate-300">Manage your account and preferences</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl">
          <UserProfile 
            appearance={{
              elements: {
                formButtonPrimary: 
                  "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl",
                card: "bg-transparent shadow-none",
                headerTitle: "text-white text-2xl font-bold",
                headerSubtitle: "text-slate-300",
                formFieldInput: 
                  "bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent",
                formFieldLabel: "text-white font-medium",
                formFieldAction: "text-purple-400 hover:text-purple-300 font-medium",
                navbar: "hidden",
                pageScrollBox: "bg-transparent",
                profileSection: "bg-white/5 rounded-lg p-6 border border-white/10",
                profileSectionTitle: "text-white font-semibold text-lg",
                profileSectionContent: "text-slate-300",
                formButtonSecondary: 
                  "bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200",
                formButtonDanger: 
                  "bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200",
                avatarBox: "w-20 h-20",
                avatarImage: "rounded-full",
                userPreviewMainIdentifier: "text-white font-semibold",
                userPreviewSecondaryIdentifier: "text-slate-300",
                userPreviewTextContainer: "text-white",
                formFieldInputShowPasswordButton: "text-purple-400 hover:text-purple-300",
                formFieldInputShowPasswordIcon: "text-purple-400",
                formFieldInputHidePasswordButton: "text-purple-400 hover:text-purple-300",
                formFieldInputHidePasswordIcon: "text-purple-400",
                badge: "bg-purple-600 text-white",
                dividerLine: "bg-white/20",
                dividerText: "text-slate-300",
                formFieldActionLink: "text-purple-400 hover:text-purple-300 font-medium",
                footerActionLink: "text-purple-400 hover:text-purple-300 font-medium",
                modalBackdrop: "bg-black/50 backdrop-blur-sm",
                modalContent: "bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl"
              },
              layout: {
                showOptionalFields: true,
                logoPlacement: "none"
              }
            }}
          />
        </div>
      </div>
    </div>
  );
} 