import svgPaths from "./svg-g5j5uh2pj7";

function TiakTiak({ className }: { className?: string }) {
  return (
    <div className={className || "h-[252px] relative w-[359px]"} data-name="TIAK TIAK">
      <div className="absolute font-['Aclonica:Regular',sans-serif] h-[76px] leading-[40px] left-[-3.9%] not-italic right-[71.87%] text-[#00983a] text-[0px] text-[40px] top-[calc(50%-184px)] whitespace-pre-wrap">
        <p className="mb-0">Tiak</p>
        <p className="text-[#3c3c3b]">{`  Tiak`}</p>
      </div>
      <div className="absolute inset-[-3.77%_84.4%_95.24%_13%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.34096 21.5">
          <path d={svgPaths.p26e27450} fill="var(--fill-0, #EECF1F)" id="Rectangle 17" />
        </svg>
      </div>
      <div className="absolute h-[11px] left-[17.1px] top-[2px] w-[7.75px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.75 11">
          <path d="M0 0H7.75V11H0V0Z" fill="var(--fill-0, #00983A)" id="Rectangle 15" />
        </svg>
      </div>
      <div className="absolute inset-[-0.24%_72.62%_94.84%_23.86%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.65 13.6">
          <path d={svgPaths.p29e4d700} fill="var(--fill-0, #E30613)" id="Rectangle 18" />
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents h-[252.829px] left-[51.3px] top-[107.58px] w-[359.581px]">
      <div className="absolute flex h-[252.829px] items-center justify-center left-[51.3px] top-[107.58px] w-[359.581px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "105" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.13deg]">
          <TiakTiak />
        </div>
      </div>
    </div>
  );
}

export default function IPhone1415ProMax() {
  return (
    <div className="bg-white relative size-full" data-name="iPhone 14 & 15 Pro Max - 16">
      <div className="absolute inset-[20.71%_33.1%_65.79%_37.44%]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.667 125.833">
          <path d={svgPaths.p15fe8630} fill="var(--fill-0, #A1D8C2)" id="icon" />
        </svg>
      </div>
      <div className="absolute bg-[#2a7e5d] h-[63px] left-[140px] rounded-[50px] top-[765px] w-[169px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] left-[175px] text-[24px] text-white top-[797px] tracking-[0.15px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">S’inscrire</p>
      </div>
      <div className="absolute bg-[#a1d8c2] h-[68px] left-[51.11px] rounded-[60px] top-[574px] w-[338px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[81.12px] not-italic text-[24px] text-[rgba(0,0,0,0.33)] top-[609.56px] tracking-[-0.48px] w-[194px]">
        <p className="leading-[1.2]">Télèphone</p>
      </div>
      <div className="absolute bg-black h-[5px] left-[165px] top-[913px] w-[136px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[81px] not-italic text-[0px] text-black top-[656.5px] tracking-[-0.48px] w-[329px]">
        <p className="leading-[1.2] text-[15.48px]">un code de vérification vous sera envoyé</p>
      </div>
      <Group />
      <div className="absolute bg-[#a1d8c2] h-[68px] left-[51.05px] rounded-[60px] top-[474px] w-[338px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[87.06px] not-italic text-[24px] text-[rgba(0,0,0,0.33)] top-[507.56px] tracking-[-0.48px] w-[194px]">
        <p className="leading-[1.2]">Prénom</p>
      </div>
      <div className="absolute bg-[#a1d8c2] h-[68px] left-[51px] rounded-[60px] top-[374px] w-[338px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[87.01px] not-italic text-[24px] text-[rgba(0,0,0,0.33)] top-[405.56px] tracking-[-0.48px] w-[194px]">
        <p className="leading-[1.2]">Nom</p>
      </div>
    </div>
  );
}