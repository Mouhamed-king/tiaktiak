import svgPaths from "./svg-0ye9xctjke";
import imgShape from "figma:asset/6d69975d740e5e1ae35e7636203ce94a4c9805f1.png";
import imgEllipse3 from "figma:asset/d99037bd9a7ce5f115c2bcc7689e0d050bff2002.png";

export default function IPhone1415ProMax() {
  return (
    <div className="bg-white overflow-clip relative rounded-[20px] size-full" data-name="iPhone 14 & 15 Pro Max - 31">
      <div className="absolute bg-black h-[5px] left-[130px] top-[912px] w-[136px]" />
      <div className="absolute h-[44px] left-[38px] overflow-clip top-[46px] w-[41px]" data-name="arrow_back">
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3333 29.3333">
            <path d={svgPaths.pa8e3300} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Aclonica:Regular',sans-serif] h-[112px] leading-[normal] left-[307px] not-italic text-[35px] text-black top-[87px] w-[312px]">Profil</p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[38px] leading-[normal] left-[79px] text-[32px] text-black top-[375px] w-[295px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Moussa Djibril Cisse
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[38px] leading-[normal] left-[155px] text-[20px] text-black top-[468px] w-[295px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Scooter MLS R4 (rouge)
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[38px] leading-[normal] left-[130px] text-[20px] text-black top-[543px] w-[295px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Moussacisse@gmail.com
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[31px] leading-[normal] left-[155px] text-[20px] text-black top-[631px] w-[132px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        775675667
      </p>
      <p className="absolute font-['Roboto:SemiBold',sans-serif] font-semibold h-[38px] leading-[normal] left-[24px] text-[20px] text-black top-[631px] w-[114px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Télèphone :
      </p>
      <p className="absolute font-['Roboto:SemiBold',sans-serif] font-semibold h-[38px] leading-[normal] left-[24px] text-[20px] text-black top-[543px] w-[114px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Email :
      </p>
      <p className="absolute font-['Roboto:SemiBold',sans-serif] font-semibold h-[38px] leading-[normal] left-[24px] text-[20px] text-black top-[713px] w-[114px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Série :
      </p>
      <p className="absolute font-['Roboto:Regular',sans-serif] font-normal h-[29px] leading-[normal] left-[155px] text-[20px] text-black top-[713px] w-[185px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        SN001775675667
      </p>
      <div className="absolute left-[70px] overflow-clip rounded-[9999px] size-[40px] top-[453px]" data-name="Avatar">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[40px] top-1/2" data-name="Shape">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgShape} />
        </div>
      </div>
      <div className="absolute h-[184px] left-[110px] top-[169px] w-[210px]">
        <img alt="" className="absolute block max-w-none size-full" height="184" src={imgEllipse3} width="210" />
      </div>
    </div>
  );
}