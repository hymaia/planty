import svgPaths from "./svg-9vbzvi0zie";
import imgNanoBanana20251125T1642082 from "figma:asset/cdf1f086c23b16469c7ffa28804d22d166a12d2f.png";

function Frame3() {
  return (
    <div className="relative rounded-[50px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-2 border-[#003300] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start justify-center p-[12px] relative w-full">
          <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[#003300] text-[16px] text-nowrap whitespace-pre">Ajouter une plante</p>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#003300] relative rounded-[50px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#003300] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start justify-center p-[12px] relative w-full">
          <p className="font-['Poppins:Bold',sans-serif] leading-[22px] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Scanner une plante</p>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full">
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6px] items-center left-[97px] top-[229px] w-[235px]" data-name="content">
      <div className="relative shrink-0 size-[195px]" data-name="nano-banana-2025-11-25T16-42-08 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgNanoBanana20251125T1642082} />
      </div>
      <Frame5 />
    </div>
  );
}

function Title() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[26px] p-[10px] top-[24px]" data-name="title">
      <p className="capitalize font-['Poppins:Bold',sans-serif] leading-[36px] not-italic relative shrink-0 text-[#003300] text-[28px] text-center text-nowrap whitespace-pre">mon jardin</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[33px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
        <g id="Frame">
          <path d={svgPaths.pe857f00} id="Vector" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p39ac5b80} id="Vector_2" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#e5f7cf] box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[12px] py-[6px] relative rounded-[12px] shrink-0 w-[75px]">
      <Frame />
      <div className="capitalize flex flex-col font-['Poppins:Regular',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#003300] text-[12px] text-center w-[38px]">
        <p className="leading-[36px]">Jardin</p>
      </div>
    </div>
  );
}

function ScanBarcode() {
  return (
    <div className="relative shrink-0 size-[33px]" data-name="scan-barcode">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
        <g id="scan-barcode">
          <path d={svgPaths.p13b93880} id="Vector" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p20798318} id="Vector_2" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p14969fc0} id="Vector_3" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p61fbc00} id="Vector_4" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M1 32L1 1L32 1L32 32L1 32Z" id="Vector_5" opacity="0" stroke="var(--stroke-0, #003300)" strokeWidth="2" />
          <path d={svgPaths.p31c49460} id="Vector_6" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p18f76b00} id="Vector_7" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[12px] py-[6px] relative shrink-0 w-[75px]">
      <ScanBarcode />
      <div className="capitalize flex flex-col font-['Poppins:Regular',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#003300] text-[12px] text-center w-[38px]">
        <p className="leading-[36px]">Santé</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[33px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
        <g id="Frame">
          <path d={svgPaths.p36b67c80} id="Vector" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p930a100} id="Vector_2" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M9.625 2.75V8.25" id="Vector_3" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p3169f80} id="Vector_4" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[12px] py-[6px] relative shrink-0 w-[75px]">
      <Frame1 />
      <div className="capitalize flex flex-col font-['Poppins:Regular',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#003300] text-[12px] text-center w-[44px]">
        <p className="leading-[36px]">Tâches</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[33px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 33">
        <g clipPath="url(#clip0_1_90)" id="Frame">
          <path d={svgPaths.pca93300} id="Vector" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p2354d500} id="Vector_2" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p3a89800} id="Vector_3" stroke="var(--stroke-0, #003300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_90">
            <rect fill="white" height="33" width="33" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[12px] py-[6px] relative shrink-0 w-[75px]">
      <Frame2 />
      <div className="capitalize flex flex-col font-['Poppins:Regular',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#003300] text-[12px] text-center w-[38px]">
        <p className="leading-[36px]">Profil</p>
      </div>
    </div>
  );
}

function Menu() {
  return (
    <div className="absolute bg-[rgba(253,255,249,0.8)] bottom-0 box-border content-start flex flex-wrap gap-[24px] items-start justify-between left-0 px-[20px] py-[12px] w-[430px]" data-name="menu">
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame9 />
    </div>
  );
}

export default function GardenSetUp() {
  return (
    <div className="relative size-full" data-name="Garden set up">
      <Content />
      <Title />
      <Menu />
    </div>
  );
}