import svgPaths from "./svg-a3mukb3fee";
import imgFrame12 from "figma:asset/ab44109568bf66c05b83f2d9ad4d278fdff86f69.png";
import imgFrame13 from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";
import imgFrame14 from "figma:asset/761b673cbce281bb72f00be929e1b35562a5ef40.png";

function Frame() {
  return (
    <div className="absolute h-[142px] left-[23px] rounded-[20px] top-[145px] w-[171px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame12} />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[142px] left-[234px] rounded-[20px] top-[145px] w-[170px]">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[20px] size-full" src={imgFrame13} />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute h-[231px] left-[23px] pointer-events-none rounded-[30px] top-[487px] w-[395px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[30px] size-full" src={imgFrame14} />
      <div aria-hidden="true" className="absolute border-0 border-black border-solid inset-0 rounded-[30px]" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <div className="absolute flex items-center justify-center left-[16px] size-[25px] top-[813px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="overflow-clip relative size-[25px]" data-name="location_on">
            <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 20.8333">
                <path d={svgPaths.pe88a580} fill="var(--fill-0, #FDD700)" id="icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame />
      <Frame1 />
      <p className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[42px] not-italic text-[20px] text-black top-[287px] w-[119px]">Livraison</p>
      <p className="absolute font-['Aclonica:Regular',sans-serif] leading-[normal] left-[257px] not-italic text-[20px] text-black top-[287px] w-[119px]">Transport</p>
      <Frame2 />
      <div className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[24px] text-black top-[751px] w-[354px] whitespace-pre-wrap">
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">{`Parcelles assainies        30 mn`}</p>
        <p>{`Guédiawaye                   15 mn`}</p>
      </div>
      <div className="absolute bg-black h-[5px] left-[147px] top-[899px] w-[136px]" />
      <div className="absolute font-['Aclonica:Regular',sans-serif] text-[24px] font-bold text-[#00983A] left-[19px] top-[20px]">
        TIAKTIAK
      </div>
      <div className="absolute bg-[#d9d9d9] h-[143px] left-[257px] rounded-[20px] top-[-9px] w-[184px]" />
      <div className="absolute left-[335px] overflow-clip size-[24px] top-[92px]" data-name="play_arrow_filled">
        <div className="absolute inset-[20.83%_20.83%_20.83%_33.33%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
            <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[383px] overflow-clip size-[24px] top-[50px]" data-name="play_arrow_filled">
        <div className="absolute inset-[20.83%_20.83%_20.83%_33.33%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 14">
            <path d="M0 14V0L11 7L0 14Z" fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[15px] size-[25px] top-[782px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="overflow-clip relative size-[25px]" data-name="location_on">
            <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 20.8333">
                <path d={svgPaths.pe88a580} fill="var(--fill-0, #FDD700)" id="icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#e0e0e0] h-[70px] left-[46px] rounded-[50px] top-[396px] w-[341px]" />
      <div className="absolute left-[347px] overflow-clip size-[24px] top-[419px]" data-name="arrow_forward">
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[147px] overflow-clip size-[24px] top-[286px]" data-name="arrow_forward">
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[371px] overflow-clip size-[24px] top-[287px]" data-name="arrow_forward">
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p3997600} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[calc(50%-84px)] not-italic text-[#49454f] text-[24px] top-[calc(50%-35.5px)] tracking-[-0.48px] w-[198px]">
        <p className="leading-[1.2]">Où allez vous ?</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] left-[272px] text-[20px] text-black top-[62px] tracking-[0.15px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Conducteur</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] left-[276px] text-[20px] text-black top-[104px] tracking-[0.15px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Client</p>
      </div>
    </div>
  );
}