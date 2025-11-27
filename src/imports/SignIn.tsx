import svgPaths from "./svg-9w3a3owfo6";
import imgNanoBanana20251125T1642081 from "figma:asset/e195e62beb05608ea1eabb94e7ef49d1b54a2733.png";

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center not-italic relative shrink-0 text-center w-full">
      <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] relative shrink-0 text-[#003300] text-[28px] w-full">Hello Again!</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#707b81] text-[16px] w-full">Welcome Back You’ve Been Missed!</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[285px]">
      <div className="relative shrink-0 size-[195px]" data-name="nano-banana-2025-11-25T16-42-08 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgNanoBanana20251125T1642081} />
      </div>
      <Frame2 />
    </div>
  );
}

function SearchButton() {
  return (
    <div className="bg-white relative rounded-[50px] shrink-0 w-full" data-name="Search/Button">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[12px] items-center pl-[14px] pr-[57px] py-[16px] relative w-full">
          <a className="[white-space-collapse:collapse] block font-['Poppins:Regular',sans-serif] leading-[0] lowercase not-italic relative shrink-0 text-[#1a3025] text-[16px] text-nowrap" href="mailto:AlissonBecker@gmail.com">
            <p className="cursor-pointer leading-[16px] whitespace-pre">
              mail<span className="[text-underline-position:from-font] decoration-solid underline">@gmail.com</span>
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">Email Address</p>
      <SearchButton />
    </div>
  );
}

function Group() {
  return (
    <div className="h-[6px] relative shrink-0 w-[69px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69 6">
        <g id="Group 306">
          <circle cx="3" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 891" r="3" />
          <circle cx="12" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 892" r="3" />
          <circle cx="21" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 893" r="3" />
          <circle cx="30" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 894" r="3" />
          <circle cx="39" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 895" r="3" />
          <circle cx="48" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 896" r="3" />
          <circle cx="57" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 897" r="3" />
          <circle cx="66" cy="3" fill="var(--fill-0, #1A3025)" id="Ellipse 898" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Eye() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Eye">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Eye">
          <path d={svgPaths.pcd87f80} id="Vector" stroke="var(--stroke-0, #1A3025)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white relative rounded-[50px] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[14px] py-[12px] relative w-full">
          <Group />
          <Eye />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Medium',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#003300] text-[16px] w-full">Password</p>
      <Frame1 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full">
      <Frame5 />
      <p className="font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#707b81] text-[12px] text-right w-full">Recovery Password</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Frame6 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#003300] relative rounded-[50px] shrink-0 w-full">
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start justify-center px-[32px] py-[16px] relative w-full">
          <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[18px] text-nowrap text-white whitespace-pre">Sign In</p>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="capitalize content-stretch flex flex-col gap-[20px] items-center leading-[16px] not-italic relative shrink-0 text-[12px] text-nowrap whitespace-pre">
      <p className="font-['Poppins:Regular',sans-serif] relative shrink-0 text-[#707b81]">Don’t have an account?</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#1a2530]">Sign Up for free</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center justify-center relative shrink-0 w-full">
      <Frame />
      <Frame10 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col h-[780px] items-center justify-between left-[47px] top-[63px] w-[335px]">
      <Frame3 />
      <Frame9 />
      <Frame8 />
    </div>
  );
}

export default function SignIn() {
  return (
    <div className="relative size-full" data-name="Sign in">
      <Frame7 />
    </div>
  );
}