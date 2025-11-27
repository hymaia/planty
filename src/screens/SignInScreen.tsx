import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import imgNanoBanana from "figma:asset/e195e62beb05608ea1eabb94e7ef49d1b54a2733.png";
import svgPaths from "../imports/svg-9w3a3owfo6";

export default function SignInScreen() {
  const { setIsAuthenticated, setCurrentScreen } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    // Simple authentication - just check if fields are filled
    if (email && password) {
      setIsAuthenticated(true);
      setCurrentScreen('garden');
    }
  };

  return (
    <div className="relative size-full min-h-screen bg-[#fcfff8]">
      <div className="absolute content-stretch flex flex-col h-[780px] items-center justify-between left-[47px] top-[63px] w-[335px]">
        {/* Header */}
        <div className="content-stretch flex flex-col gap-[20px] items-center not-italic relative shrink-0 text-center w-full">
          <div className="relative shrink-0 size-[195px]">
            <img 
              alt="PlantCare mascot" 
              className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" 
              src={imgNanoBanana} 
            />
          </div>
          <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] relative shrink-0 text-[#003300] text-[28px] w-full">
            Bienvenue!
          </p>
          <p className="font-['Poppins:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#707b81] text-[16px] w-full">
            Prenez soin de vos plantes et gagnez des points
          </p>
        </div>

        {/* Form */}
        <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-full">
          {/* Email */}
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
            <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">
              Email
            </p>
            <div className="bg-white relative rounded-[50px] shrink-0 w-full">
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[12px] items-center px-[20px] py-[16px] relative w-full">
                  <input
                    type="email"
                    placeholder="mail@gmail.com"
                    className="flex-1 font-['Poppins:Regular',sans-serif] text-[16px] text-[#1a3025] outline-none bg-transparent"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Password */}
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">
                Mot de passe
              </p>
              <div className="bg-white relative rounded-[50px] shrink-0 w-full">
                <div className="flex flex-row items-center size-full">
                  <div className="box-border content-stretch flex items-center justify-between px-[20px] py-[12px] relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="flex-1 font-['Poppins:Regular',sans-serif] text-[16px] text-[#1a3025] outline-none bg-transparent"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSignIn()}
                    />
                    <button
                      className="relative shrink-0 size-[24px]"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                        <g>
                          <path 
                            d={svgPaths.pcd87f80} 
                            stroke="#1A3025" 
                            strokeLinecap="round" 
                            strokeWidth="1.5" 
                          />
                        </g>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#707b81] text-[12px] text-right w-full cursor-pointer">
              Mot de passe oublié?
            </p>
          </div>
        </div>

        {/* Sign In Button */}
        <div className="content-stretch flex flex-col gap-[40px] items-center justify-center relative shrink-0 w-full">
          <button
            className="bg-[#003300] relative rounded-[50px] shrink-0 w-full"
            onClick={handleSignIn}
          >
            <div className="flex flex-row justify-center size-full">
              <div className="box-border content-stretch flex gap-[8px] items-start justify-center px-[32px] py-[16px] relative w-full">
                <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[18px] text-nowrap text-white whitespace-pre">
                  Commencer
                </p>
              </div>
            </div>
          </button>
          
          <div className="capitalize content-stretch flex flex-col gap-[20px] items-center leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap whitespace-pre">
            <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[#707b81]">
              Nouveau ici?
            </p>
            <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#1a2530] cursor-pointer">
              Créer un compte
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
