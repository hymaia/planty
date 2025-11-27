import svgPaths from "../imports/svg-rq7daojce4";

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const NavButton = ({ 
    screen, 
    icon, 
    label 
  }: { 
    screen: string; 
    icon: React.ReactNode; 
    label: string;
  }) => {
    const isActive = currentScreen === screen;
    
    return (
      <div
        className={`box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[12px] py-[6px] relative shrink-0 w-[75px] cursor-pointer transition-colors rounded-[12px] ${
          isActive ? "bg-[#e5f7cf]" : ""
        }`}
        onClick={() => onNavigate(screen)}
      >
        {icon}
        <div className="capitalize flex flex-col font-['Poppins:Regular',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#003300] text-[12px] text-center">
          <p className="leading-[36px]">{label}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed bg-[rgba(253,255,249,0.8)] backdrop-blur-sm bottom-0 box-border content-start flex flex-nowrap gap-[8px] items-start justify-between left-0 px-[12px] pt-[8px] pb-[28px] w-full z-10">
      <NavButton
        screen="garden"
        label="Jardin"
        icon={
          <div className="relative shrink-0 size-[33px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
              <g>
                <path d={svgPaths.pe857f00} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p39ac5b80} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        }
      />
      
      <NavButton
        screen="camera"
        label="Scan"
        icon={
          <div className="relative shrink-0 size-[33px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
              <g>
                <path d={svgPaths.p13b93880} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p20798318} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p14969fc0} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p61fbc00} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p31c49460} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p18f76b00} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        }
      />
      
      <NavButton
        screen="tasks"
        label="Tâches"
        icon={
          <div className="relative shrink-0 size-[33px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
              <g>
                <path d={svgPaths.p36b67c80} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p930a100} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M9.625 2.75V8.25" stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3169f80} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        }
      />
      
      <NavButton
        screen="profile"
        label="Profil"
        icon={
          <div className="relative shrink-0 size-[33px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
              <g clipPath="url(#clip0_1_90)">
                <path d={svgPaths.pca93300} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p2354d500} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3a89800} stroke="#003300" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
              <defs>
                <clipPath id="clip0_1_90">
                  <rect fill="white" height="33" width="33" />
                </clipPath>
              </defs>
            </svg>
          </div>
        }
      />
    </div>
  );
}