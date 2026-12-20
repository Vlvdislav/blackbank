import { DeferredImage } from "./DeferredImage";
import React, { useState } from "react";
import { faq } from "./content.json";
import variants from "./steps.json";
import { ScrollTrigger } from "gsap/ScrollTrigger";
function Questions() {
  const [active, set] = useState(0);
  return (
    <div
      className="questions"
      onTransitionEnd={(e) => {
        if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
      }}
    >
      {faq.map(([q, a], i) => (
        <article key={q}>
          <button
            aria-controls={"answer" + i}
            aria-expanded={active === i}
            onClick={() => set(active === i ? -1 : i)}
          >
            {q}
            <span aria-hidden>{active === i ? "−" : "+"}</span>
          </button>
          <div id={"answer" + i} aria-hidden={active !== i}>
            <p>{a}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
const assetPathPrefix = "/figma";
const imgPng = `${assetPathPrefix}/49f3c0028a39c428.webp`;
const imgPng1 = `${assetPathPrefix}/e980fbb770e0508e.webp`;
const img6 = `${assetPathPrefix}/ab7770efd0f22146.webp`;
const img7 = `${assetPathPrefix}/ac7bb120b96fdf21.webp`;
const img8 = `${assetPathPrefix}/260358ae638e6264.webp`;
const img9 = `${assetPathPrefix}/064660e8f334cf6f.webp`;
const img13 = `${assetPathPrefix}/e7bce1a1d7decc35.webp`;
const img19 = `${assetPathPrefix}/11c0db17a0a65bc9.webp`;
const img = `${assetPathPrefix}/098f9e1db25fb46a.svg`;
const img1 = `${assetPathPrefix}/603a0f0e05f4fe92.webp`;
const img2 = `${assetPathPrefix}/d7a25f67a9ca74b9.svg`;
const imgMagicMouse = `${assetPathPrefix}/13c41196212b7fa8.svg`;
const img3 = `${assetPathPrefix}/e67aecaced7f7a00.svg`;
const imgEllipse = `${assetPathPrefix}/53b36914850ae508.svg`;
const imgEllipse1 = `${assetPathPrefix}/e07fd9c83c0ab61a.svg`;
const imgEllipse2 = `${assetPathPrefix}/dd191f3d3ddb2528.svg`;
const imgEllipse3 = `${assetPathPrefix}/70ee36d97414861e.svg`;
const imgVector = `${assetPathPrefix}/6e73b3109d173960.svg`;
const imgEllipse4 = `${assetPathPrefix}/cd2819ad05a9b878.svg`;
const imgLine = `${assetPathPrefix}/f01e03103fcd1430.svg`;
const img4 = `${assetPathPrefix}/05f09dc98d6f7d74.webp`;
const img5 = `${assetPathPrefix}/8abaf900eda374d7.svg`;
const img10 = `${assetPathPrefix}/cfac5f5a4b4a7153.svg`;
const img11 = `${assetPathPrefix}/014a174db04bf6a5.svg`;
const img12 = `${assetPathPrefix}/9abac1b692fe1789.webp`;
const imgEllipse5 = `${assetPathPrefix}/4587238c551cd19f.svg`;
const img14 = `${assetPathPrefix}/b1d14d5f70564a50.svg`;
const img15 = `${assetPathPrefix}/53a4842eb8f89c6d.webp`;
const img16 = `${assetPathPrefix}/fe47f867b30a4316.webp`;
const img17 = `${assetPathPrefix}/da7e2f3efbed7e6c.svg`;
const img18 = `${assetPathPrefix}/7e12e0b934f98a11.svg`;
export function Hero() {
  return (
    <section id="hero" className="sheet">
      {" "}
      <div className="lines absolute h-[1080px] left-0 top-0 w-[1920px]">
        <img
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img}
        />
      </div>
      <div className="glow absolute h-[420px] left-[1250px] top-[345px] w-[390px]">
        <div className="absolute inset-[-27.62%_-29.74%]">
          <img alt="" className="block max-w-none size-full" src={img1} />
        </div>
      </div>
      <div className="pendant">
        <div className="stage">
          <div className="poster">
            <img
              fetchPriority="high"
              src={imgPng}
              alt="Карта Black Bank на ленте"
            />
            <img fetchPriority="high" src={imgPng1} alt="" />
          </div>
          <button hidden aria-pressed="false" aria-label="Перевернуть карту" />
        </div>{" "}
      </div>
      <div
        aria-hidden="true"
        className="seal absolute flex items-center justify-center left-[1405.66px] size-[184.48px] top-[730px]"
      >
        <div className="flex-none rotate-[12deg]">
          <div className="relative size-[155.54px]">
            <div className="absolute left-0 size-[155.54px] top-0">
              <div className="absolute inset-[-3.47%_-6.93%_-9.41%_-5.94%]">
                <img alt="" className="block max-w-none size-full" src={img3} />
              </div>
            </div>
            <div className="absolute left-[7.7px] size-[140.14px] top-[7.7px]">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgEllipse}
              />
            </div>
            <div className="absolute left-[11.55px] size-[132.44px] top-[11.55px]">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgEllipse1}
              />
            </div>
            <div className="absolute left-[32.34px] size-[90.86px] top-[32.34px]">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgEllipse2}
              />
            </div>
            <div className="absolute left-0 overflow-clip size-[155.54px] top-0">
              <div className="absolute flex h-[17.995px] items-center justify-center left-[26.51px] top-[32.97px] w-[18.661px]">
                <div className="flex-none rotate-[-49.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    B
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.124px] items-center justify-center left-[35.15px] top-[25.39px] w-[17.004px]">
                <div className="flex-none rotate-[-38.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    L
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[19.271px] items-center justify-center left-[44.18px] top-[19px] w-[17.145px]">
                <div className="flex-none rotate-[-27.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    A
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.181px] items-center justify-center left-[55.04px] top-[15.81px] w-[14.132px]">
                <div className="flex-none rotate-[-16.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    C
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[16.885px] items-center justify-center left-[67.12px] top-[14.41px] w-[11.487px]">
                <div className="flex-none rotate-[-5.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    K
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.181px] items-center justify-center left-[86.36px] top-[15.81px] w-[14.132px]">
                <div className="flex-none rotate-[16.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    B
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[19.271px] items-center justify-center left-[95.1px] top-[19.45px] w-[17.145px]">
                <div className="flex-none rotate-[27.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    A
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[19.369px] items-center justify-center left-[102.9px] top-[25px] w-[18.569px]">
                <div className="flex-none rotate-[38.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    N
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[17.995px] items-center justify-center left-[110.61px] top-[33.25px] w-[18.661px]">
                <div className="flex-none rotate-[49.5deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    K
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute left-0 overflow-clip size-[155.54px] top-0">
              <div className="absolute flex h-[21.853px] items-center justify-center left-[25.51px] top-[104.28px] w-[21.927px]">
                <div className="flex-none rotate-[48deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    W
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[19.41px] items-center justify-center left-[35.94px] top-[113.22px] w-[18.304px]">
                <div className="flex-none rotate-[36deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    O
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.277px] items-center justify-center left-[47.62px] top-[119.5px] w-[14.73px]">
                <div className="flex-none rotate-[24deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    R
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[17.522px] items-center justify-center left-[60.38px] top-[123.59px] w-[12.13px]">
                <div className="flex-none rotate-[12deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    L
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[16.953px] items-center justify-center left-[70.27px] top-[125.5px] w-[11.61px]">
                <div className="flex-none rotate-[5.97deg]">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    D
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.769px] items-center justify-center left-[80.54px] top-[122.87px] w-[17.999px]">
                <div className="-rotate-[12deg] flex-none">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    W
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[16.244px] items-center justify-center left-[95.43px] top-[120.54px] w-[10.162px]">
                <div className="-rotate-[24deg] flex-none">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    I
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[18.822px] items-center justify-center left-[101.78px] top-[113.46px] w-[17.495px]">
                <div className="-rotate-[36deg] flex-none">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    D
                  </p>
                </div>
              </div>
              <div className="absolute flex h-[17.394px] items-center justify-center left-[110.41px] top-[106.17px] w-[17.912px]">
                <div className="-rotate-[48deg] flex-none">
                  <p className="[word-break:break-word] family-Unbounded font-medium leading-[15.4px] relative text-[#201a14] text-[10.78px] tracking-[-0.048em] whitespace-nowrap">
                    E
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute left-[19.25px] size-[6.16px] top-[74.69px]">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgEllipse3}
              />
            </div>
            <div className="absolute left-[130.13px] size-[6.16px] top-[74.69px]">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgEllipse3}
              />
            </div>
            <div className="absolute inset-[35.15%_29.7%_38.47%_29.7%]">
              <div className="absolute inset-[-5.81%_-3.55%_-3.28%_-3.55%]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgVector}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="brand absolute content-stretch flex gap-[11px] items-center left-[160px] overflow-clip top-[51px]">
        <div className="h-[31.625px] relative shrink-0 w-[46px]">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={img2}
          />
        </div>
        <p className="[word-break:break-word] family-Unbounded font-medium leading-[36px] relative shrink-0 text-[#f6f5f2] text-[26px] tracking-[-0.048em] whitespace-nowrap">
          BLACK BANK
        </p>
      </div>
      <div className="contact absolute content-stretch flex items-center left-[1310px] overflow-clip top-[55px]">
        <a
          className="[word-break:break-word] block family-Onest font-medium leading-[0] relative shrink-0 text-[#f6f5f2] text-[18px] tracking-[-0.02em] whitespace-nowrap"
          href="https://t.me/black2bank"
          target="_blank"
        >
          <p className="cursor-pointer leading-[25px] whitespace-pre">{`Telegram   ↗`}</p>
        </a>
      </div>
      <h1 className="headline absolute content-stretch flex flex-col items-start left-[153px] overflow-clip top-[276px]">
        <p className="[word-break:break-word] family-Unbounded font-medium leading-[114px] mb-[-1px] relative shrink-0 text-[#f6f5f2] text-[114px] tracking-[-0.04em] whitespace-nowrap">
          Карта для
        </p>
        <div className="content-stretch flex items-center mb-[-1px] overflow-clip pl-[78px] relative shrink-0">
          <p className="[word-break:break-word] family-Unbounded font-medium leading-[114px] relative shrink-0 text-[#f6f5f2] text-[114px] tracking-[-0.04em] whitespace-nowrap">
            жизни за
          </p>
        </div>
        <p className="[word-break:break-word] family-Unbounded font-medium leading-[0] relative shrink-0 text-[#f6f5f2] text-[114px] tracking-[-0.04em] whitespace-nowrap">
          <span
            className="bg-clip-text leading-[114px] text-[transparent]"
            style={{
              backgroundImage:
                "linear-gradient(163.63054652788094deg, rgb(250, 249, 246) 9.0164%, rgb(206, 206, 206) 39.344%, rgb(255, 254, 250) 66.393%, rgb(165, 165, 166) 90.984%)",
            }}
          >
            границей
          </span>
          <span className="leading-[114px] text-[#ff6936]">.</span>
        </p>
      </h1>
      <div className="intro [word-break:break-word] absolute family-Onest font-normal leading-[0] left-[161px] opacity-[.91] text-[#ceced0] text-[22px] top-[670px] tracking-[-0.02em] whitespace-nowrap">
        <p className="leading-[31px] mb-0">
          Поможем выбрать страну выпуска и оформить карту
        </p>
        <p className="leading-[31px]">
          для поездок, подписок и покупок онлайн.
        </p>
      </div>
      <a
        href="#journal"
        className="down absolute bg-gradient-to-b border border-[#55555a] border-solid content-stretch cursor-pointer flex from-[#29292c] gap-[12px] h-[54px] items-center justify-center left-[864px] opacity-[.88] overflow-clip rounded-[28px] to-[#19191c] top-[980px] w-[192px]"
      >
        <div className="h-[25.5px] overflow-clip relative shrink-0 w-[17px]">
          <div className="absolute inset-[6.67%_15%]">
            <div className="absolute inset-[-1.92%_-3.57%]">
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgMagicMouse}
              />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] family-Onest font-medium leading-[normal] relative shrink-0 text-[#f5f5f7] text-[15px] text-left whitespace-nowrap">
          Листайте ниже
        </p>
      </a>{" "}
      <div className="rule absolute bg-gradient-to-r from-[#e5e3de73] h-px left-[160px] to-[#99999900] top-[130px] via-[#cecfca33] via-[80%] w-[1300px]" />
      <a
        className="ticket absolute block cursor-pointer h-[76px] left-[161px] overflow-clip rounded-[9px] top-[771px] w-[340px]"
        href="https://t.me/black2bank"
        style={{
          backgroundImage:
            "linear-gradient(158.3837227098021deg, rgb(226, 223, 217) 9.0164%, rgb(255, 254, 250) 50%, rgb(232, 228, 222) 90.984%)",
        }}
        target="_blank"
      >
        <div
          className="absolute h-[76px] left-[249px] top-0 w-[91px]"
          style={{
            backgroundImage:
              "linear-gradient(124.03661118445348deg, rgb(255, 129, 77) 9.0164%, rgb(255, 89, 29) 90.984%)",
          }}
        />
        <p className="[word-break:break-word] absolute family-Onest font-medium leading-[29px] left-[25px] text-[#101113] text-[21px] text-left top-[24px] tracking-[-0.02em] whitespace-nowrap">
          Написать в telegram
        </p>
        <p className="[word-break:break-word] absolute family-Onest font-medium leading-[42px] left-[285px] text-[#101113] text-[30px] text-left top-[17px] tracking-[-0.02em] whitespace-nowrap">
          ↗
        </p>
        <div className="absolute left-[241px] size-[14px] top-[-7px]">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgEllipse4}
          />
        </div>
        <div className="absolute left-[241px] size-[14px] top-[69px]">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgEllipse4}
          />
        </div>
        <div className="absolute flex h-[56px] items-center justify-center left-[248px] top-[10px] w-0">
          <div className="flex-none rotate-[90deg]">
            <div className="h-0 relative w-[56px]">
              <div className="absolute inset-[-0.85px_0_0_0]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgLine}
                />
              </div>
            </div>
          </div>
        </div>
      </a>
      <div className="service absolute content-stretch flex gap-[18px] items-center left-[161px] overflow-clip top-[1002px]">
        <p className="[word-break:break-word] family-IBM_Plex_Mono leading-[20px] not-italic relative shrink-0 text-[#f5f3ed] text-[14px] tracking-[1%] whitespace-nowrap">
          BLACK BANK
        </p>
        <div className="bg-[#777] h-px relative shrink-0 w-[56px]" />
        <p className="[word-break:break-word] family-IBM_Plex_Mono leading-[20px] not-italic relative shrink-0 text-[#a6a6aa] text-[14px] tracking-[1%] whitespace-nowrap">
          DIGITAL / CRYPTO / WW
        </p>
      </div>
      <div className="code absolute content-stretch flex gap-[2px] items-center left-[1606px] opacity-[.74] overflow-clip top-[994px]">
        <div className="bg-[#aaa9a5] h-[36px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[36px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[36px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[36px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[36px] relative shrink-0 w-[3px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-[2px]" />
        <div className="bg-[#aaa9a5] h-[29px] relative shrink-0 w-px" />
      </div>
    </section>
  );
}
export function Journal() {
  return (
    <section id="journal" className="sheet">
      {" "}
      <div className="panel absolute h-[2180px] left-0 top-0 w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img4}
        />
      </div>
      <div className="lines absolute h-[2180px] left-0 top-0 w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img5}
        />
      </div>
      <h2 className="journalTitle [word-break:break-word] absolute content-stretch flex flex-col family-Unbounded font-medium items-start left-[156px] overflow-clip text-[#f6f5f2] text-[111px] top-[118px] tracking-[-0.048em] whitespace-nowrap">
        <p className="leading-[111px] relative shrink-0">От брони</p>
        <p className="leading-[111px] relative shrink-0">отеля до</p>
        <p className="leading-[0] relative shrink-0">
          <span className="leading-[111px]">подписки</span>
          <span className="leading-[111px] text-[#ff6936]">.</span>
        </p>
      </h2>
      <figure>
        {" "}
        <div className="absolute h-[608px] left-[1208px] overflow-clip rounded-[5px] top-[70px] w-[552px]">
          <div
            data-photo
            className="absolute h-[672px] left-0 top-[-32px] w-[552px]"
          >
            <DeferredImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              loading="lazy"
              decoding="async"
              srcSet={
                img6.replace(".webp", "-sm.webp") + " 600w, " + img6 + " 1024w"
              }
              sizes="(max-width: 900px) 90vw, 31vw"
              src={img6}
            />
          </div>
        </div>
        <figcaption className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] items-start left-[1211px] overflow-clip top-[706px] whitespace-nowrap">
          <p className="family-Unbounded font-medium leading-[48px] relative shrink-0 text-[#f6f5f2] text-[48px] tracking-[-0.048em]">
            Поездки
          </p>
          <div className="family-Onest font-normal leading-[0] relative shrink-0 text-[#cdcdcf] text-[22px] tracking-[-0.02em]">
            <p className="leading-[31px] mb-0">Бронируйте отели и берите</p>
            <p className="leading-[31px]">транспорт в аренду.</p>
          </div>
        </figcaption>{" "}
        <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[164px] left-[1519px] text-[#10111330] text-[164px] text-shadow-[0px_1px_3px_#000000e6] top-[573px] tracking-[-0.048em] whitespace-nowrap">
          01
        </p>
        <div className="absolute flex h-[175.616px] items-center justify-center left-[1171.01px] top-[124px] w-[63.804px]">
          <div className="flex-none rotate-[5deg]">
            <div className="bg-[#ff692f] h-[172px] overflow-clip relative rounded-[3px] w-[49px]">
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[10px] tracking-[-0.048em] whitespace-nowrap">
                BB
              </p>
              <div className="absolute bg-[#101113] h-px left-[8px] top-[41px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[44.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[48.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[51.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[55.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[59px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[62.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[66.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[69.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[73.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[77px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[80.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[84.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[87.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[91.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[95px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[98.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[102.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[105.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[109.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[113px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[116.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[120.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[123.8px] w-[33px]" />
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[13.5px] text-[#101113] text-[15px] top-[137px] tracking-[-0.048em] whitespace-nowrap">
                01
              </p>
            </div>
          </div>
        </div>
      </figure>
      <figure>
        {" "}
        <div className="absolute h-[612px] left-[160px] overflow-clip rounded-[5px] top-[480px] w-[486px]">
          <div
            data-photo
            className="absolute h-[676px] left-0 top-[-32px] w-[486px]"
          >
            <DeferredImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              loading="lazy"
              decoding="async"
              srcSet={
                img7.replace(".webp", "-sm.webp") + " 600w, " + img7 + " 1024w"
              }
              sizes="(max-width: 900px) 90vw, 31vw"
              src={img7}
            />
          </div>
        </div>
        <figcaption className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] h-[195px] items-start left-[596px] overflow-clip top-[925px] w-[460px] whitespace-nowrap">
          <p className="absolute family-Unbounded font-medium leading-[70px] left-0 text-[#f6f5f2] text-[70px] top-0 tracking-[-0.048em]">
            Подписки
          </p>
          <div className="absolute family-Onest font-normal leading-[0] left-[88px] text-[#cdcdcf] text-[22px] top-[88px] tracking-[-0.02em]">
            <p className="leading-[31px] mb-0">
              Оплачивайте подписки в App Store
            </p>
            <p className="leading-[31px]">и на стриминговых сервисах.</p>
          </div>
        </figcaption>{" "}
        <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[164px] left-[461px] text-[#10111330] text-[164px] text-shadow-[0px_1px_3px_#000000e6] top-[477px] tracking-[-0.048em] whitespace-nowrap">
          02
        </p>
        <div className="absolute flex h-[176.18px] items-center justify-center left-[139px] top-[827.88px] w-[66.71px]">
          <div className="-rotate-[6deg] flex-none">
            <div className="bg-[#f4f3ed] h-[172px] overflow-clip relative rounded-[3px] w-[49px]">
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[10px] tracking-[-0.048em] whitespace-nowrap">
                BB
              </p>
              <div className="absolute bg-[#101113] h-px left-[8px] top-[41px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[44.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[48.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[51.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[55.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[59px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[62.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[66.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[69.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[73.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[77px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[80.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[84.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[87.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[91.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[95px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[98.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[102.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[105.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[109.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[113px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[116.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[120.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[123.8px] w-[33px]" />
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[137px] tracking-[-0.048em] whitespace-nowrap">
                02
              </p>
            </div>
          </div>
        </div>
      </figure>
      <figure>
        {" "}
        <div className="absolute h-[454px] left-[1297px] overflow-clip rounded-[5px] top-[1196px] w-[424px]">
          <div
            data-photo
            className="absolute h-[518px] left-0 top-[-32px] w-[424px]"
          >
            <DeferredImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              loading="lazy"
              decoding="async"
              srcSet={
                img8.replace(".webp", "-sm.webp") + " 600w, " + img8 + " 1024w"
              }
              sizes="(max-width: 900px) 90vw, 31vw"
              src={img8}
            />
          </div>
        </div>
        <figcaption className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] items-start left-[1242px] overflow-clip top-[1678px] whitespace-nowrap">
          <p className="family-Unbounded font-medium leading-[48px] relative shrink-0 text-[#f6f5f2] text-[48px] tracking-[-0.048em]">
            Покупки онлайн
          </p>
          <div className="family-Onest font-normal leading-[0] relative shrink-0 text-[#cdcdcf] text-[22px] tracking-[-0.02em]">
            <p className="leading-[31px] mb-0">Расплачивайтесь в зарубежных</p>
            <p className="leading-[31px]">интернет-магазинах.</p>
          </div>
        </figcaption>{" "}
        <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[164px] left-[1145px] text-[#10111330] text-[164px] text-shadow-[0px_1px_3px_#000000e6] top-[1139px] tracking-[-0.048em] whitespace-nowrap">
          03
        </p>
        <div className="absolute flex h-[176.18px] items-center justify-center left-[1637.02px] top-[1304px] w-[66.71px]">
          <div className="flex-none rotate-[6deg]">
            <div className="bg-[#f4f3ed] h-[172px] overflow-clip relative rounded-[3px] w-[49px]">
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[10px] tracking-[-0.048em] whitespace-nowrap">
                BB
              </p>
              <div className="absolute bg-[#101113] h-px left-[8px] top-[41px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[44.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[48.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[51.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[55.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[59px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[62.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[66.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[69.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[73.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[77px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[80.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[84.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[87.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[91.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[95px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[98.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[102.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[105.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[109.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[113px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[116.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[120.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[123.8px] w-[33px]" />
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[137px] tracking-[-0.048em] whitespace-nowrap">
                03
              </p>
            </div>
          </div>
        </div>
      </figure>
      <figure>
        {" "}
        <div className="absolute h-[552px] left-[260px] overflow-clip rounded-[5px] top-[1330px] w-[578px]">
          <div
            data-photo
            className="absolute h-[616px] left-0 top-[-32px] w-[578px]"
          >
            <DeferredImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              loading="lazy"
              decoding="async"
              srcSet={
                img9.replace(".webp", "-sm.webp") + " 600w, " + img9 + " 1024w"
              }
              sizes="(max-width: 900px) 90vw, 31vw"
              src={img9}
            />
          </div>
        </div>
        <figcaption className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] items-start left-[262px] overflow-clip top-[1910px] whitespace-nowrap">
          <p className="family-Unbounded font-medium leading-[53px] relative shrink-0 text-[#f6f5f2] text-[53px] tracking-[-0.048em]">
            За границей
          </p>
          <div className="family-Onest font-normal leading-[0] relative shrink-0 text-[#cdcdcf] text-[22px] tracking-[-0.02em]">
            <p className="leading-[31px] mb-0">Используйте карту для</p>
            <p className="leading-[31px]">повседневных расходов.</p>
          </div>
        </figcaption>{" "}
        <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[164px] left-[145px] text-[#10111330] text-[164px] text-shadow-[0px_1px_3px_#000000e6] top-[1750px] tracking-[-0.048em] whitespace-nowrap">
          04
        </p>
        <div className="absolute flex h-[175.616px] items-center justify-center left-[803px] top-[1384.73px] w-[63.804px]">
          <div className="-rotate-[5deg] flex-none">
            <div className="bg-[#ff692f] h-[172px] overflow-clip relative rounded-[3px] w-[49px]">
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[10px] tracking-[-0.048em] whitespace-nowrap">
                BB
              </p>
              <div className="absolute bg-[#101113] h-px left-[8px] top-[41px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[44.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[48.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[51.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[55.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[59px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[62.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[66.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[69.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[73.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[77px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[80.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[84.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[87.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[91.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[95px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[98.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[102.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2.8px] left-[8px] top-[105.8px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[1.8px] left-[8px] top-[109.4px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[113px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[116.6px] w-[33px]" />
              <div className="absolute bg-[#101113] h-[2px] left-[8px] top-[120.2px] w-[33px]" />
              <div className="absolute bg-[#101113] h-px left-[8px] top-[123.8px] w-[33px]" />
              <p className="[word-break:break-word] absolute family-Unbounded font-medium leading-[21px] left-[11px] text-[#101113] text-[15px] top-[137px] tracking-[-0.048em] whitespace-nowrap">
                04
              </p>
            </div>
          </div>
        </div>
      </figure>
    </section>
  );
}
export function Steps() {
  return (
    <section id="steps" className="sheet">
      {" "}
      <div className="panel absolute h-[760px] left-0 top-[160px] w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img10}
        />
      </div>
      <div className="lines absolute h-[1080px] left-0 top-0 w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img11}
        />
      </div>
      <div className="refraction absolute h-[900px] left-0 top-[90px] w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img12}
        />
      </div>
      <div className="apply [word-break:break-word] absolute content-stretch flex flex-col gap-[36px] items-start leading-[0] left-[159px] overflow-clip top-[367px] whitespace-nowrap">
        <div className="family-Unbounded font-medium relative shrink-0 text-[#f6f5f2] text-[0px] tracking-[-0.048em]">
          <p className="leading-[61px] mb-0 text-[58px]">От заявки</p>
          <p className="text-[58px]">
            <span className="leading-[61px] text-[#acacb0]">до выпуска</span>
            <span className="leading-[61px] text-[#ff6936]">.</span>
          </p>
        </div>
        <div className="family-Onest font-normal relative shrink-0 text-[#cdcdcf] text-[22px] tracking-[-0.02em]">
          <p className="leading-[31px] mb-0">Поможем оформить зарубежную</p>
          <p className="leading-[31px]">карту за четыре шага.</p>
        </div>
        <a
          className="bg-[#f6f5f2] content-stretch cursor-pointer flex family-Onest font-medium gap-[46px] items-center overflow-clip pl-[31px] pr-[26px] py-[16px] relative rounded-[45px] shrink-0 text-left tracking-[-0.02em]"
          href="https://t.me/black2bank"
          target="_blank"
        >
          <div className="relative shrink-0 text-[#101113] text-[21px]">
            <p className="cursor-pointer leading-[29px]">Написать в telegram</p>
          </div>
          <div className="relative shrink-0 text-[#111] text-[25px]">
            <p className="cursor-pointer leading-[35px]">↗</p>
          </div>
        </a>
      </div>
      <div className="plate absolute h-[900px] left-[730px] overflow-clip top-[90px] w-[500px]">
        <div className="absolute flex h-[552.03px] items-center justify-center left-[42.38px] top-[167.98px] w-[415.246px]">
          <div className="flex-none rotate-[13deg]">
            <div className="border-2 border-[#eeeeef] border-solid h-[494.52px] relative rounded-[19px] shadow-[6px_21px_23px_0px_#00000080] w-[312px]">
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[19px] size-full"
                loading="lazy"
                decoding="async"
                srcSet={
                  img13.replace(".webp", "-sm.webp") +
                  " 600w, " +
                  img13 +
                  " 1024w"
                }
                sizes="(max-width: 900px) 90vw, 31vw"
                src={img13}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="panels">
        {variants.map((v) => (
          <article key={v.node} data-step>
            <p className="number">{v.number}</p>
            <h3>{v.title}</h3>
            <p>{v.description}</p>
          </article>
        ))}
      </div>{" "}
      <div className="progress absolute content-stretch flex gap-[5px] items-center left-[1387px] overflow-clip top-[772px]">
        <div className="bg-[#ff6936] h-[2px] relative rounded-[1px] shrink-0 w-[86px]" />
        <div className="bg-[#55555a] h-[2px] relative rounded-[1px] shrink-0 w-[86px]" />
        <div className="bg-[#55555a] h-[2px] relative rounded-[1px] shrink-0 w-[86px]" />
        <div className="bg-[#55555a] h-[2px] relative rounded-[1px] shrink-0 w-[86px]" />
      </div>
      <div className="guide absolute bg-white h-[500px] left-[656px] opacity-[.19] top-[280px] w-px" />
      <div className="marker absolute left-[811px] size-[7px] top-[328px]">
        <img
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={imgEllipse5}
        />
      </div>
      <div className="guide absolute bg-white h-[500px] left-[1296px] opacity-[.19] top-[280px] w-px" />
      <div className="marker absolute left-[971px] size-[7px] top-[238px]">
        <img
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={imgEllipse5}
        />
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section id="faq" className="sheet">
      {" "}
      <div className="lines absolute h-[800px] left-0 top-0 w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img14}
        />
      </div>
      <h2 className="faqTitle [word-break:break-word] absolute family-Unbounded font-medium leading-[0] left-[156px] text-[#f6f5f2] text-[77px] top-[201px] tracking-[-0.048em] whitespace-nowrap">
        <p className="leading-[77px] mb-0">Частые</p>
        <p>
          <span className="leading-[77px]">вопросы</span>
          <span className="leading-[77px] text-[#ff6936]">.</span>
        </p>
      </h2>
      <Questions />
    </section>
  );
}
export function Contacts() {
  return (
    <section id="contacts" className="sheet">
      {" "}
      <div className="panel absolute h-[1320px] left-0 top-0 w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img15}
        />
      </div>
      <div className="lines absolute h-[790px] left-0 top-[70px] w-[1920px]">
        <DeferredImage
          alt=""
          className="absolute block inset-0 max-w-none size-full"
          src={img16}
        />
      </div>
      <div className="case absolute h-[880px] left-[920px] mix-blend-screen overflow-clip top-[50px] w-[1000px]">
        <div
          className="absolute h-[880px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[1000px_880px] overflow-clip top-0 w-[1000px]"
          style={{ maskImage: `url("${img17}")` }}
        >
          <div
            className="absolute h-[880px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[1000px_880px] top-0 w-[1000px]"
            style={{ maskImage: `url("${img18}")` }}
          >
            <DeferredImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              loading="lazy"
              decoding="async"
              srcSet={
                img19.replace(".webp", "-sm.webp") +
                " 600w, " +
                img19 +
                " 1280w"
              }
              sizes="(max-width: 900px) 90vw, 55vw"
              src={img19}
            />
          </div>
        </div>
      </div>
      <div className="talk [word-break:break-word] absolute content-stretch flex flex-col gap-[36px] items-start left-[157px] overflow-clip top-[265px] whitespace-nowrap">
        <div className="family-Unbounded font-medium leading-[0] relative shrink-0 text-[#f6f5f2] text-[99px] tracking-[-0.048em]">
          <p className="leading-[99px] mb-0">Поговорим</p>
          <p className="leading-[99px] mb-0">о вашей</p>
          <p>
            <span className="leading-[99px]">задаче</span>
            <span className="leading-[99px] text-[#ff6936]">?</span>
          </p>
        </div>
        <div className="family-Onest font-normal leading-[0] relative shrink-0 text-[#d7d7da] text-[23px] tracking-[-0.02em]">
          <p className="leading-[32px] mb-0">
            Напишите, для чего вам нужна карта
          </p>
          <p className="leading-[32px]">и где планируете ей пользоваться.</p>
        </div>
        <a
          className="bg-[#ff6936] content-stretch cursor-pointer flex gap-[40px] items-center overflow-clip pl-[30px] pr-[26px] py-[16px] relative rounded-[40px] shrink-0 text-[#efefef] text-left tracking-[-0.02em]"
          href="https://t.me/black2bank"
          target="_blank"
        >
          <p className="family-Onest font-medium leading-[28px] relative shrink-0 text-[20px]">
            Написать в Telegram
          </p>
          <p className="family-Onest font-normal leading-[35px] relative shrink-0 text-[25px]">
            ↗
          </p>
        </a>
      </div>
      <div className="bottom absolute bg-[#101113] h-[390px] left-0 overflow-clip top-[930px] w-[1920px]">
        <div className="absolute bg-[#444446] h-px left-[160px] top-0 w-[1600px]" />
        <div className="absolute content-stretch flex gap-[11px] items-center left-[160px] overflow-clip top-[56px]">
          <div className="h-[31.625px] relative shrink-0 w-[46px]">
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={img2}
            />
          </div>
          <p className="[word-break:break-word] family-Unbounded font-medium leading-[36px] relative shrink-0 text-[#f6f5f2] text-[26px] tracking-[-0.048em] whitespace-nowrap">
            BLACK BANK
          </p>
        </div>
        <p className="[word-break:break-word] absolute family-Onest font-medium leading-[20px] left-[866px] text-[#b8b8ba] text-[14px] top-[64px] tracking-[-0.02em] whitespace-pre">{`DIGITAL   /   CRYPTO   /   WW`}</p>
        <a
          className="[word-break:break-word] absolute block family-Onest font-medium leading-[0] left-[1582px] text-[#f6f5f2] text-[18px] top-[60px] tracking-[-0.02em] whitespace-nowrap"
          href="https://t.me/black2bank"
          target="_blank"
        >
          <p className="cursor-pointer leading-[25px] whitespace-pre">{`t.me/black2bank   ↗`}</p>
        </a>
        <p
          className="wordmark [word-break:break-word] absolute bg-clip-text family-Unbounded font-semibold leading-[normal] left-[-20px] text-[257.218px] text-[transparent] top-[158px] tracking-[-0.06em] whitespace-nowrap"
          style={{
            backgroundImage:
              "linear-gradient(176.7946838944547deg, rgb(56, 58, 63) 10.4%, rgb(147, 150, 157) 21.6%, rgb(240, 240, 239) 32%, rgb(121, 124, 128) 41.6%, rgb(38, 39, 43) 52.8%, rgb(91, 94, 99) 57.6%, rgb(172, 175, 177) 68.8%, rgb(52, 53, 56) 83.2%, rgb(17, 18, 21) 90.4%)",
          }}
        >
          BLACK BANK
        </p>
      </div>
    </section>
  );
}
