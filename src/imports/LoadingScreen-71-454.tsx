import svgPaths from "./svg-j2fu5i4zt2";
import imgRectangle36 from "figma:asset/ab44109568bf66c05b83f2d9ad4d278fdff86f69.png";

export default function LoadingScreen() {
  return (
    <div className="bg-white relative size-full" data-name="Loading screen">
      <div className="absolute bg-black h-[5px] left-[159px] top-[899px] w-[136px]" />
      <div className="-translate-x-1/2 absolute h-[221px] left-[calc(50%-1px)] top-[226px] w-[354px]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 354 221">
          <g id="Vector">
            <path d={svgPaths.p1ed5de00} fill="#00983A" />
            <path d={svgPaths.p1c237200} fill="#00983A" />
            <path d={svgPaths.p3beee100} fill="#00983A" />
            <path d={svgPaths.p2fe75c00} fill="#00983A" />
            <path d={svgPaths.p2399980} fill="#3C3C3B" />
            <path d={svgPaths.p2760e470} fill="#00983A" />
            <path d={svgPaths.p308b6800} fill="#3C3C3B" />
            <path d={svgPaths.pe7d000} fill="#E30613" />
            <path d={svgPaths.pe930680} fill="#3C3C3B" />
            <path d={svgPaths.p186eeb00} fill="var(--fill-0, #FFED00)" />
            <path d={svgPaths.p33d9a080} fill="#3C3C3B" />
            <path d={svgPaths.p3bee9f80} fill="var(--fill-0, #FFED00)" />
          </g>
        </svg>
      </div>
      <div className="-translate-x-1/2 absolute h-[97px] left-1/2 top-[556px] w-[94px]" data-name="Circular-indeterminate progress indicator">
        <div className="absolute flex inset-[52.65%_0.66%_0.02%_63.31%] items-center justify-center">
          <div className="flex-none h-[11.607px] rotate-100 w-[17.176px]">
            <div className="relative size-full" data-name="Active indicator">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.6142 27.3042">
                <path clipRule="evenodd" d={svgPaths.p19720900} fill="var(--fill-0, #369449)" fillRule="evenodd" id="Active indicator" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-7.83%_-5.34%_-7.56%_-7.84%] items-center justify-center">
          <div className="flex-none h-[38.917px] rotate-100 w-[40.004px]">
            <div className="relative size-full" data-name="Track">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96.9201 91.5441">
                <path clipRule="evenodd" d={svgPaths.p1be66b00} fill="var(--fill-0, #706A7F)" fillRule="evenodd" id="Track" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[314px] left-[37px] opacity-5 top-[534px] w-[367px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle36} />
      </div>
      <div className="absolute h-[705.78px] left-[59px] top-[54px] w-[324.46px]">
        <div className="absolute inset-[0_-0.22%_0_-0.11%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 325.533 706.571">
            <path d={svgPaths.p82ed1a0} id="Vector 1" opacity="0.08" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[14px] size-[90.841px] top-[9px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="opacity-5 overflow-clip relative size-[90.841px]" data-name="location_on">
            <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.561 75.7012">
                <path d={svgPaths.p11533900} fill="var(--fill-0, #FDD700)" id="icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[346px] size-[90.841px] top-[263px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="opacity-5 overflow-clip relative size-[90.841px]" data-name="location_on">
            <div className="absolute inset-[8.33%_16.67%]" data-name="icon">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.561 75.7012">
                <path d={svgPaths.p11533900} fill="var(--fill-0, #E30613)" id="icon" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}