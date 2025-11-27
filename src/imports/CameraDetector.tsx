import svgPaths from "./svg-5nhkhqzqrr";
import imgImage74 from "figma:asset/696f3cb9f8183a869d55a7245b1c42a1f439a6ba.png";
import imgImage75 from "figma:asset/65ef6846e6c7ecdec2dd49eb24598f7029b51881.png";

function Scan() {
  return (
    <div className="absolute h-[282px] left-[97px] top-[295px] w-[235px]" data-name="Scan">
      <div className="absolute inset-[-0.71%_-0.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 239 286">
          <g id="Scan">
            <path d={svgPaths.p3dc88b00} id="Rectangle 1071" stroke="var(--stroke-0, white)" strokeWidth="4" />
            <g id="Group 110">
              <path d="M2 124.071H237" id="Vector 2060" stroke="var(--stroke-0, white)" strokeDasharray="4 4" strokeWidth="2" />
              <rect fill="url(#paint0_linear_3_267)" height="113.96" id="Rectangle 1072" width="235" x="2" y="124.456" />
            </g>
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_3_267" x1="119.5" x2="119.5" y1="114.446" y2="238.416">
              <stop stopColor="white" stopOpacity="0.81" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function DirectionLeft() {
  return (
    <div className="absolute inset-[26.04%_38.54%]" data-name="direction left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 12">
        <g id="direction left">
          <path clipRule="evenodd" d={svgPaths.pc7c0800} fill="var(--fill-0, #003300)" fillRule="evenodd" id="Vector 175 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function BackArrow() {
  return (
    <div className="[grid-area:1_/_1] ml-0 mt-0 overflow-clip relative size-[24px]" data-name="Back/Arrow">
      <DirectionLeft />
    </div>
  );
}

function AppsCircle() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="apps-circle">
      <BackArrow />
    </div>
  );
}

function MenuIcon() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[14px] items-center justify-center p-[15px] relative rounded-[40px] shrink-0 size-[44px]" data-name="Menu/Icon">
      <AppsCircle />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[78px] items-center relative shrink-0 w-[44px]">
      <MenuIcon />
    </div>
  );
}

function Frame6() {
  return (
    <div className="backdrop-blur-[15px] backdrop-filter bg-[#101817] box-border content-stretch flex gap-[10px] items-center opacity-70 px-[16px] py-[12px] relative rounded-[14px] shrink-0">
      <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Pointer la caméra sur votre plante</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute content-stretch flex gap-[68px] items-center left-[25px] top-[32px]">
      <Frame13 />
      <Frame6 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#e2e2e2] box-border content-stretch flex flex-col gap-[12px] items-center justify-center px-[8px] py-[10px] relative rounded-[12px] shrink-0 size-[72px]">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[58px] relative w-[56px]" data-name="image 74">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage74} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[rgba(255,217,102,0.15)] box-border content-stretch flex gap-[10px] items-center justify-center px-[4px] py-0 relative rounded-[12px] shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#d8b23f] text-[12px] text-nowrap whitespace-pre">Indice de confiance : 33%</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#1f4e20] text-[16px] w-[138px]">Plant Komarika</p>
      <p className="font-['Poppins:ExtraLight_Italic',sans-serif] italic leading-[18px] relative shrink-0 text-[#828a89] text-[12px] text-nowrap whitespace-pre">Regal Do Lobo</p>
      <Frame16 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[179px]">
      <Frame7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[9px] items-center relative shrink-0">
      <Frame2 />
      <Frame8 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3438b2a0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#1f4e20] box-border content-stretch flex gap-[10px] items-start p-[8px] relative rounded-[40px] shrink-0">
      <Frame />
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-white relative rounded-[14px] shrink-0 w-full" data-name="Container 01">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[12px] relative w-full">
          <Frame9 />
          <Frame4 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#e2e2e2] box-border content-stretch flex flex-col gap-[12px] items-center justify-center px-[8px] py-[10px] relative rounded-[12px] shrink-0 size-[72px]">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[58px] relative w-[56px]" data-name="image 74">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage74} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="bg-[rgba(255,217,102,0.15)] box-border content-stretch flex gap-[10px] items-center justify-center px-[4px] py-0 relative rounded-[12px] shrink-0">
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#d8b23f] text-[12px] text-nowrap whitespace-pre">Indice de confiance : 33%</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#1f4e20] text-[16px] w-[138px]">Plant Komarika</p>
      <p className="font-['Poppins:ExtraLight_Italic',sans-serif] italic leading-[18px] relative shrink-0 text-[#828a89] text-[12px] text-nowrap whitespace-pre">Regal Do Lobo</p>
      <Frame17 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[179px]">
      <Frame10 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[9px] items-center relative shrink-0">
      <Frame3 />
      <Frame11 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3438b2a0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#1f4e20] box-border content-stretch flex gap-[10px] items-start p-[8px] relative rounded-[40px] shrink-0">
      <Frame1 />
    </div>
  );
}

function Container() {
  return (
    <div className="bg-white relative rounded-[14px] shrink-0 w-full" data-name="Container 3">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[12px] relative w-full">
          <Frame12 />
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[13px] items-start left-[21px] top-[775px] w-[387px]">
      <Container1 />
      <Container />
    </div>
  );
}

export default function CameraDetector() {
  return (
    <div className="relative size-full" data-name="Camera Detector">
      <div className="absolute left-[-232px] size-[932px] top-0" data-name="image 75">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage75} />
      </div>
      <Scan />
      <Frame14 />
      <Frame15 />
    </div>
  );
}