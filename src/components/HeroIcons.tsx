import { useId } from "react";

// Hero icons and decorations from the Figma file (were /images/figma/*.svg), as React components.
// They draw with currentColor (set the colour with a text-* class) and are decorative (aria-hidden).
// width / height default to the Figma sizes.

// feature icons (Figma vuesax linear set), 44 × 44
export function HeroCupIcon({ width = 44, height = 44, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M22.275 30.25V34.1" />
      <path d="M13.1083 40.3333H31.4417V38.5C31.4417 36.4833 29.7917 34.8333 27.775 34.8333H16.775C14.7583 34.8333 13.1083 36.4833 13.1083 38.5V40.3333V40.3333Z" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" />
      <path d="M11.275 40.3333H33.275" />
      <path d="M22 29.3333C14.905 29.3333 9.16667 23.595 9.16667 16.5V11C9.16667 6.94833 12.4483 3.66667 16.5 3.66667H27.5C31.5517 3.66667 34.8333 6.94833 34.8333 11V16.5C34.8333 23.595 29.095 29.3333 22 29.3333Z" />
      <path d="M10.0283 21.3583C8.65333 20.9183 7.44333 20.1117 6.49 19.1583C4.84 17.325 3.74 15.125 3.74 12.5583C3.74 9.99167 5.75667 7.975 8.32333 7.975H9.515C9.14833 8.81833 8.965 9.75333 8.965 10.725V16.225C8.965 18.0583 9.35 19.7817 10.0283 21.3583Z" />
      <path d="M33.9717 21.3583C35.3467 20.9183 36.5567 20.1117 37.51 19.1583C39.16 17.325 40.26 15.125 40.26 12.5583C40.26 9.99167 38.2433 7.975 35.6767 7.975H34.485C34.8517 8.81833 35.035 9.75333 35.035 10.725V16.225C35.035 18.0583 34.65 19.7817 33.9717 21.3583Z" />
    </svg>
  );
}

export function HeroVideoIcon({ width = 44, height = 44, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M22.9717 37.4367H11.385C5.59167 37.4367 3.66667 33.5867 3.66667 29.7183V14.2817C3.66667 8.48833 5.59167 6.56333 11.385 6.56333H22.9717C28.765 6.56333 30.69 8.48833 30.69 14.2817V29.7183C30.69 35.5117 28.7467 37.4367 22.9717 37.4367Z" />
      <path d="M35.7867 31.35L30.69 27.775V16.2067L35.7867 12.6317C38.28 10.89 40.3333 11.9533 40.3333 15.015V28.985C40.3333 32.0467 38.28 33.11 35.7867 31.35Z" />
      <path d="M23.8333 17.4167C23.8333 18.9354 22.6021 20.1667 21.0833 20.1667C19.5646 20.1667 18.3333 18.9354 18.3333 17.4167C18.3333 15.8979 19.5646 14.6667 21.0833 14.6667C22.6021 14.6667 23.8333 15.8979 23.8333 17.4167Z" />
    </svg>
  );
}

export function HeroMobileIcon({ width = 44, height = 44, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className={className} aria-hidden="true">
      <ellipse cx="22" cy="34.8333" rx="1.83333" ry="1.83333" fill="currentColor" stroke="none" />
      <path d="M18.3333 3.66667H17.1667C13.3954 3.66667 11.5098 3.66667 10.3382 4.83824C9.16667 6.00981 9.16667 7.89543 9.16667 11.6667V32.3333C9.16667 36.1046 9.16667 37.9902 10.3382 39.1618C11.5098 40.3333 13.3954 40.3333 17.1667 40.3333H26.8333C30.6046 40.3333 32.4902 40.3333 33.6618 39.1618C34.8333 37.9902 34.8333 36.1046 34.8333 32.3333V11.6667C34.8333 7.89543 34.8333 6.00981 33.6618 4.83824C32.4902 3.66667 30.6046 3.66667 26.8333 3.66667H25.6667M18.3333 3.66667L19.5809 4.91421C19.8699 5.20324 20.0144 5.34776 20.1982 5.42388C20.382 5.5 20.5863 5.5 20.9951 5.5H23.0049C23.4137 5.5 23.618 5.5 23.8018 5.42388C23.9856 5.34776 24.1301 5.20324 24.4191 4.91421L25.6667 3.66667M18.3333 3.66667H25.6667" />
    </svg>
  );
}

export function HeroClubIcon({ width = 44, height = 44, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M31.6676 34.0659L37.1633 36.3144C38.7739 36.8864 39.9227 35.7846 39.726 33.8623L39.5706 32.3937C39.5368 32.0605 39.7157 31.61 39.9733 31.3803L41.1128 30.3715C42.5995 29.0471 42.502 27.5027 40.8914 26.9307L36.6667 25.6667C35.75 29.3333 33.9167 31.1667 31.6676 34.0659ZM12.2305 34.0659L7.47729 36.4669C6.04686 37.1239 4.84018 36.1067 4.78629 34.2035L4.74983 32.7493C4.74023 32.4193 4.51787 31.9865 4.2495 31.7755L3.06295 30.8494C1.51395 29.6329 1.41423 28.1074 2.84465 27.4504L7.33333 25.6667C8.66806 29.3333 10.2763 31.7755 12.2305 34.0659Z" />
      <path d="M37.3277 20.471C37.3277 28.8917 31.2145 36.7786 22.8626 39.0862C22.2944 39.2412 21.6744 39.2412 21.1061 39.0862C12.7542 36.7786 6.64102 28.8917 6.64102 20.471V12.9112C6.64102 11.4991 7.70871 9.89763 9.03468 9.3638L18.6264 5.43761C20.7789 4.55937 23.207 4.55937 25.3596 5.43761L34.9513 9.3638C36.2601 9.89763 37.345 11.4991 37.345 12.9112L37.3277 20.471Z" />
      <path d="M21.241 15.0981H14.9597C14.5481 15.0981 14.1186 15.3128 14.1186 15.7244V27.5532C14.1186 27.9829 14.6018 28.1798 15.0671 28.1798C15.5502 28.1798 16.0155 27.9829 16.0155 27.5534V22.3817H18.7893C19.2188 22.3817 19.3977 21.988 19.3977 21.648C19.3977 21.2363 19.183 20.8784 18.7893 20.8784H16.0155V16.7804H21.241C21.6347 16.7804 21.8495 16.3866 21.8495 15.9214C21.8495 15.5276 21.6705 15.0981 21.241 15.0981Z" fill="currentColor" stroke="none" />
      <path d="M29.8666 23.9564C29.3476 23.9564 28.9717 24.1174 28.936 24.5827C28.8644 25.3702 28.7033 26.6049 26.878 26.6049C25.4643 26.6049 24.6947 25.8712 24.6947 24.2965V19.089C24.6947 17.5141 25.4643 16.7805 26.8422 16.7805C28.6855 16.7805 28.9003 18.0689 28.936 18.6953C28.9539 19.1247 29.3119 19.3216 29.8845 19.3216C30.5288 19.3216 30.833 19.1426 30.833 18.3374C30.833 16.4405 29.2224 15.0983 26.7707 15.0983C24.6053 15.0983 22.7979 16.1898 22.7979 19.089V24.2965C22.7979 27.1956 24.5874 28.2871 26.7528 28.2871C29.2045 28.2871 30.8329 26.9092 30.8329 24.9407C30.8329 24.1533 30.5287 23.9564 29.8666 23.9564Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

// arrow in the primary button, 24 × 24
export function ArrowRightIcon({ width = 24, height = 24, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12H19" />
      <path d="M12 5L19 12L12 19" />
    </svg>
  );
}

// 1px line between the features (Figma "Line 98"), 51 × 1
export function DividerLine({ width = 51, height = 1, className }: any) {
  return (
    <svg width={width} height={height} viewBox="0 0 51 1" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
      <line y1="0.5" x2="51" y2="0.5" stroke="currentColor" />
    </svg>
  );
}

// dark blurred ellipse behind the hero text (Figma 29:414), 777.6 × 752.6. Fill: currentColor.
// The blur filter gets a unique id (useId), so several glows on a page never share one.
export function HeroGlow({ width = 777.6, height = 752.6, className }: any) {
  const filter = "hero-glow-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg width={width} height={height} viewBox="0 0 777.6 752.6" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true">
      <g filter={"url(#" + filter + ")"}>
        <ellipse cx="388.8" cy="376.3" rx="288" ry="275.5" fill="currentColor" />
      </g>
      <defs>
        <filter id={filter} x="0" y="0" width="777.6" height="752.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="50.4" />
        </filter>
      </defs>
    </svg>
  );
}
