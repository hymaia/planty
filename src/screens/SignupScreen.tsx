import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import plantyIllustration from "figma:asset/f0249662264d441e37e92978210b0b05103091a1.png";

interface SignupScreenProps {
  onSignupSuccess: () => void;
  onNavigateToLogin: () => void;
}

export default function SignupScreen({ onSignupSuccess, onNavigateToLogin }: SignupScreenProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    if (password.length < 6) {
      toast.error("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2b7f0fb3/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email,
            password,
            name,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Signup error:", data);
        
        // Handle specific error: email already exists
        if (data.code === "email_exists" || response.status === 409) {
          toast.error("Compte existant", {
            description: data.error || "Un compte existe déjà avec cet email.",
            action: {
              label: "Se connecter",
              onClick: onNavigateToLogin
            }
          });
          return;
        }
        
        toast.error("Échec de l'inscription", {
          description: data.error || "Une erreur est survenue",
        });
        return;
      }

      toast.success("Compte créé avec succès!", {
        description: "Vous pouvez maintenant vous connecter 🌿",
      });

      onSignupSuccess();
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Erreur d'inscription", {
        description: "Une erreur est survenue. Réessayez.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#e5f7cf] to-[#fcfff8] relative size-full min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <img 
            src={plantyIllustration} 
            alt="Planty" 
            className="size-48 object-contain mx-auto mb-4"
          />
          <h1 className="font-['Poppins:Bold',sans-serif] text-[#003300] text-[32px] mb-2">
            Planty
          </h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
            Créez votre jardin virtuel
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="bg-white rounded-[24px] p-6 shadow-xl">
          <h2 className="font-['Poppins:SemiBold',sans-serif] text-[#003300] text-[20px] mb-6">
            Créer un compte
          </h2>

          {/* Name Input */}
          <div className="mb-4">
            <label className="font-['Poppins:Medium',sans-serif] text-[#003300] text-[14px] mb-2 block">
              Nom
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#707b81]" />
              <input
                type="text"
                className="w-full bg-[#f9f9f9] rounded-[12px] pl-12 pr-4 py-3 font-['Poppins:Regular',sans-serif] text-[14px] text-[#003300] outline-none focus:ring-2 focus:ring-[#1f4e20]/20 transition-all"
                placeholder="Votre nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="mb-4">
            <label className="font-['Poppins:Medium',sans-serif] text-[#003300] text-[14px] mb-2 block">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#707b81]" />
              <input
                type="email"
                className="w-full bg-[#f9f9f9] rounded-[12px] pl-12 pr-4 py-3 font-['Poppins:Regular',sans-serif] text-[14px] text-[#003300] outline-none focus:ring-2 focus:ring-[#1f4e20]/20 transition-all"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="font-['Poppins:Medium',sans-serif] text-[#003300] text-[14px] mb-2 block">
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#707b81]" />
              <input
                type={showPassword ? "text" : "password"}
                className="w-full bg-[#f9f9f9] rounded-[12px] pl-12 pr-12 py-3 font-['Poppins:Regular',sans-serif] text-[14px] text-[#003300] outline-none focus:ring-2 focus:ring-[#1f4e20]/20 transition-all"
                placeholder="Minimum 6 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#707b81] hover:text-[#003300] transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="mb-6">
            <label className="font-['Poppins:Medium',sans-serif] text-[#003300] text-[14px] mb-2 block">
              Confirmer le mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#707b81]" />
              <input
                type={showPassword ? "text" : "password"}
                className="w-full bg-[#f9f9f9] rounded-[12px] pl-12 pr-4 py-3 font-['Poppins:Regular',sans-serif] text-[14px] text-[#003300] outline-none focus:ring-2 focus:ring-[#1f4e20]/20 transition-all"
                placeholder="Confirmer le mot de passe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#1f4e20] text-white font-['Poppins:Bold',sans-serif] w-full py-4 rounded-[50px] text-[16px] flex items-center justify-center gap-2 hover:bg-[#003300] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                Création...
              </>
            ) : (
              "Créer mon compte"
            )}
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="font-['Poppins:Regular',sans-serif] text-[#707b81] text-[14px]">
              Déjà un compte ?{" "}
              <button
                type="button"
                className="text-[#1f4e20] font-['Poppins:SemiBold',sans-serif] hover:underline"
                onClick={onNavigateToLogin}
                disabled={isLoading}
              >
                Se connecter
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
