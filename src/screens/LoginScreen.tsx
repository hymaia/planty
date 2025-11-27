import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import svgPaths from "../imports/svg-f7ddyor582";
import imgNanoBanana20251125T1642081 from "figma:asset/e195e62beb05608ea1eabb94e7ef49d1b54a2733.png";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface LoginScreenProps {
  onLoginSuccess: (accessToken: string, userId: string) => void;
  onNavigateToSignup: () => void;
}

export default function LoginScreen({ onLoginSuccess, onNavigateToSignup }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    setIsLoading(true);

    try {
      const { createClient } = await import("@supabase/supabase-js@2.39.3");
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error("Login error:", error);
        toast.error("Échec de connexion", {
          description: error.message === "Invalid login credentials" 
            ? "Email ou mot de passe incorrect" 
            : error.message,
        });
        return;
      }

      if (!data.session?.access_token || !data.user?.id) {
        toast.error("Erreur de session");
        return;
      }

      toast.success("Connexion réussie!", {
        description: "Bienvenue dans votre jardin 🌿",
      });

      onLoginSuccess(data.session.access_token, data.user.id);
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Erreur de connexion", {
        description: "Une erreur est survenue. Réessayez.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#e5f7cf] to-[#fcfff8] relative size-full min-h-screen" data-name="Sign in">
      <form onSubmit={handleLogin} className="absolute content-stretch flex flex-col h-[780px] items-center justify-between left-1/2 -translate-x-1/2 top-[63px] w-[335px]">
        {/* Header with image */}
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[285px]">
          <div className="relative shrink-0 size-[195px]" data-name="nano-banana-2025-11-25T16-42-08 1">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgNanoBanana20251125T1642081} />
          </div>
          <div className="content-stretch flex flex-col gap-[20px] items-center not-italic relative shrink-0 text-center w-full">
            <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] relative shrink-0 text-[#003300] text-[28px] w-full">Hello Again!</p>
            <p className="font-['Poppins:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#707b81] text-[16px] w-full">Welcome Back You've Been Missed!</p>
          </div>
        </div>

        {/* Form fields */}
        <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-full">
          {/* Email field */}
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
            <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">Email Address</p>
            <div className="bg-white relative rounded-[50px] shrink-0 w-full" data-name="Search/Button">
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[12px] items-center pl-[14px] pr-[14px] py-[16px] relative w-full">
                  <input
                    type="email"
                    className="[white-space-collapse:collapse] block font-['Poppins:Regular',sans-serif] leading-[16px] lowercase not-italic relative shrink-0 text-[#1a3025] text-[16px] w-full bg-transparent outline-none"
                    placeholder="mail@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Password field */}
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">Password</p>
              <div className="bg-white relative rounded-[50px] shrink-0 w-full">
                <div className="flex flex-row items-center size-full">
                  <div className="box-border content-stretch flex items-center justify-between px-[14px] py-[12px] relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="font-['Poppins:Regular',sans-serif] leading-[16px] text-[#1a3025] text-[16px] flex-1 bg-transparent outline-none"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="relative shrink-0 size-[24px] ml-2"
                      onClick={() => setShowPassword(!showPassword)}
                      data-name="Eye"
                    >
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                        <g id="Eye">
                          <path d={svgPaths.pcd87f80} id="Vector" stroke="var(--stroke-0, #1A3025)" strokeLinecap="round" strokeWidth="1.5" />
                        </g>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#707b81] text-[12px] text-right w-full">Recovery Password</p>
          </div>
        </div>

        {/* Submit button and signup link */}
        <div className="content-stretch flex flex-col gap-[40px] items-center justify-center relative shrink-0 w-full">
          <button
            type="submit"
            className="bg-[#003300] relative rounded-[50px] shrink-0 w-full hover:bg-[#1f4e20] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            <div className="flex flex-row justify-center size-full">
              <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[32px] py-[16px] relative w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="size-5 animate-spin text-white" />
                    <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[18px] text-nowrap text-white whitespace-pre">Connexion...</p>
                  </>
                ) : (
                  <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[18px] text-nowrap text-white whitespace-pre">Sign In</p>
                )}
              </div>
            </div>
          </button>

          <div className="capitalize content-stretch flex flex-col gap-[20px] items-center leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap whitespace-pre">
            <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[#707b81]">Don't have an account?</p>
            <button
              type="button"
              className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#1a2530] hover:text-[#003300] transition-colors"
              onClick={onNavigateToSignup}
              disabled={isLoading}
            >
              Sign Up for free
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}