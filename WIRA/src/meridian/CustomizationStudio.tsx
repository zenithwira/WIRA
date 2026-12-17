import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "./cn";
import {
  ACCENT_COLOURS,
  CREST_PRESETS,
  CUSTOMIZER_PRODUCTS,
  CustomizerProduct,
  DECORATION_METHODS,
  FABRICS,
  FITS,
  LOGO_PLACEMENTS,
  NUMBER_PLACEMENTS,
  PATTERNS,
  PRIMARY_COLOURS,
  SIZES,
  TYPOGRAPHY_STYLES,
} from "./siteData";
import { ArrowRight, Reveal, WordHeading } from "./ui";

const NECK_LABELS = ["Woven neck label", "Printed neck label", "No label"];
const FINISHING_EXTRAS = ["Hang tag", "Side-seam flag label", "Custom polybag"];
const STUDIO_STEPS = [
  "Product",
  "Fabric",
  "Colour & Pattern",
  "Logo & Branding",
  "Personalise",
  "Size & Fit",
];

type CustomElementKey = "phrase" | "frontNumber" | "shortsNumber" | "initials" | "playerName" | "backNumber";
type CustomElementPositions = Record<CustomElementKey, { x: number; y: number }>;

interface GarmentGeometry {
  body: string;
  secondaryPanel: string;
  leftSleeve: string;
  rightSleeve: string;
  collar: string;
  sidePanels: string;
  stitchPaths: string[];
  tx: (x: number) => number;
  hasShortsZone: boolean;
}

function buildGarmentGeometry(
  productId: string,
  fitId: string,
  isSideProfile: boolean,
  isBack: boolean
): GarmentGeometry {
  const fitFactor =
    fitId === "slim" ? 0.93 : fitId === "athletic" ? 0.97 : 1.02;
  const tx = (x: number) => 200 + (x - 200) * (isSideProfile ? 0.56 : fitFactor);

  // 1. Football Shorts or Basketball Shorts
  if (productId === "football-shorts" || productId === "basketball-shorts") {
    const isBball = productId === "basketball-shorts";
    const bottomY = isBball ? 366 : 334;
    const body = `
      M ${tx(104)} 72
      Q 200 78 ${tx(296)} 72
      C ${tx(308)} 152, ${tx(320)} 242, ${tx(328)} ${bottomY}
      Q ${tx(270)} ${bottomY + 10} ${tx(210)} ${bottomY + 4}
      L 200 208
      L ${tx(190)} ${bottomY + 4}
      Q ${tx(130)} ${bottomY + 10} ${tx(72)} ${bottomY}
      C ${tx(80)} 242, ${tx(92)} 152, ${tx(104)} 72 Z
    `;
    const secondaryPanel = `
      M ${tx(72)} ${bottomY - 22}
      Q ${tx(130)} ${bottomY - 12} ${tx(190)} ${bottomY - 18}
      L ${tx(190)} ${bottomY + 4}
      Q ${tx(130)} ${bottomY + 10} ${tx(72)} ${bottomY} Z
      M ${tx(210)} ${bottomY - 18}
      Q ${tx(270)} ${bottomY - 12} ${tx(328)} ${bottomY - 22}
      L ${tx(328)} ${bottomY}
      Q ${tx(270)} ${bottomY + 10} ${tx(210)} ${bottomY + 4} Z
    `;
    const leftSleeve = `
      M ${tx(104)} 72
      L ${tx(122)} 73
      L ${tx(96)} ${bottomY + 3}
      L ${tx(72)} ${bottomY}
      C ${tx(80)} 242, ${tx(92)} 152, ${tx(104)} 72 Z
    `;
    const rightSleeve = `
      M ${tx(296)} 72
      L ${tx(278)} 73
      L ${tx(304)} ${bottomY + 3}
      L ${tx(328)} ${bottomY}
      C ${tx(320)} 242, ${tx(308)} 152, ${tx(296)} 72 Z
    `;
    const collar = `
      M ${tx(104)} 72
      Q 200 78 ${tx(296)} 72
      L ${tx(299)} 102
      Q 200 108 ${tx(101)} 102 Z
    `;
    const sidePanels = `
      M ${tx(118)} 102 L ${tx(94)} ${bottomY} L ${tx(104)} ${bottomY} L ${tx(128)} 102 Z
      M ${tx(282)} 102 L ${tx(306)} ${bottomY} L ${tx(296)} ${bottomY} L ${tx(272)} 102 Z
    `;
    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M 200 104 V 208`,
        `M ${tx(101)} 92 Q 200 98 ${tx(299)} 92`,
      ],
      tx,
      hasShortsZone: true,
    };
  }

  // 2. Leggings
  if (productId === "leggings") {
    const body = `
      M ${tx(122)} 52
      Q 200 58 ${tx(278)} 52
      C ${tx(294)} 135, ${tx(298)} 230, ${tx(284)} 422
      L ${tx(242)} 424
      C ${tx(232)} 310, ${tx(218)} 225, 200 186
      C ${tx(182)} 225, ${tx(168)} 310, ${tx(158)} 424
      L ${tx(116)} 422
      C ${tx(102)} 230, ${tx(106)} 135, ${tx(122)} 52 Z
    `;
    const collar = `
      M ${tx(122)} 52
      Q 200 58 ${tx(278)} 52
      L ${tx(283)} 96
      Q 200 104 ${tx(117)} 96 Z
    `;
    const leftSleeve = `
      M ${tx(117)} 96 L ${tx(134)} 98 C ${tx(124)} 230, ${tx(124)} 320, ${tx(132)} 422 L ${tx(116)} 422 C ${tx(102)} 230, ${tx(106)} 135, ${tx(117)} 96 Z
    `;
    const rightSleeve = `
      M ${tx(283)} 96 L ${tx(266)} 98 C ${tx(276)} 230, ${tx(276)} 320, ${tx(268)} 422 L ${tx(284)} 422 C ${tx(298)} 230, ${tx(294)} 135, ${tx(283)} 96 Z
    `;
    const sidePanels = `
      M ${tx(134)} 98 L ${tx(144)} 99 L ${tx(142)} 422 L ${tx(132)} 422 Z
      M ${tx(266)} 98 L ${tx(256)} 99 L ${tx(258)} 422 L ${tx(268)} 422 Z
    `;
    const secondaryPanel = `
      M ${tx(117)} 96 Q 200 132 ${tx(283)} 96 L ${tx(285)} 124 Q 200 156 ${tx(115)} 124 Z
    `;
    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M 200 56 V 186`,
        `M ${tx(134)} 98 L ${tx(132)} 422`,
        `M ${tx(266)} 98 L ${tx(268)} 422`,
      ],
      tx,
      hasShortsZone: true,
    };
  }

  // 3. Sports Bras
  if (productId === "sports-bra") {
    const neckDepth = isBack ? 148 : 118;
    const body = `
      M ${tx(140)} 56
      L ${tx(166)} 56
      Q 200 ${neckDepth} ${tx(234)} 56
      L ${tx(260)} 56
      C ${tx(264)} 112, ${tx(278)} 154, ${tx(296)} 178
      L ${tx(290)} 286
      Q 200 296 ${tx(110)} 286
      L ${tx(104)} 178
      C ${tx(122)} 154, ${tx(136)} 112, ${tx(140)} 56 Z
    `;
    const collar = `
      M ${tx(140)} 56
      L ${tx(166)} 56
      Q 200 ${neckDepth} ${tx(234)} 56
      L ${tx(241)} 66
      Q 200 ${neckDepth + 12} ${tx(159)} 66 Z
    `;
    const leftSleeve = `
      M ${tx(140)} 56 L ${tx(166)} 56 L ${tx(158)} 148 L ${tx(126)} 148 Z
    `;
    const rightSleeve = `
      M ${tx(234)} 56 L ${tx(260)} 56 L ${tx(274)} 148 L ${tx(242)} 148 Z
    `;
    const sidePanels = `
      M ${tx(104)} 178 L ${tx(126)} 174 L ${tx(128)} 256 L ${tx(112)} 254 Z
      M ${tx(296)} 178 L ${tx(274)} 174 L ${tx(272)} 256 L ${tx(288)} 254 Z
    `;
    const secondaryPanel = `
      M ${tx(158)} 148 Q 200 176 ${tx(242)} 148 L ${tx(254)} 254 Q 200 262 ${tx(146)} 254 Z
      M ${tx(110)} 254 Q 200 264 ${tx(290)} 254 L ${tx(290)} 286 Q 200 296 ${tx(110)} 286 Z
    `;
    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M ${tx(156)} 132 C ${tx(146)} 175, ${tx(146)} 215, ${tx(152)} 254`,
        `M ${tx(244)} 132 C ${tx(254)} 175, ${tx(254)} 215, ${tx(248)} 254`,
      ],
      tx,
      hasShortsZone: false,
    };
  }

  // 4. Complete Football Kits, Tracksuits, or Cricket Uniforms (Coordinated Top + Bottom)
  if (
    productId === "complete-kit" ||
    productId === "tracksuit" ||
    productId === "cricket-uniform"
  ) {
    const isLongBottom =
      productId === "tracksuit" || productId === "cricket-uniform";
    const isLongSleeve = productId === "tracksuit";
    const sleeveEndLeftX = isLongSleeve ? 36 : 42;
    const sleeveEndRightX = isLongSleeve ? 364 : 358;
    const sleeveEndY = isLongSleeve ? 218 : 132;
    const bottomY = isLongBottom ? 430 : 392;

    const body = `
      M ${tx(142)} 38
      C ${tx(120)} 44, ${tx(98)} 52, ${tx(82)} 62
      L ${tx(sleeveEndLeftX)} ${sleeveEndY}
      L ${tx(74)} ${sleeveEndY + 14}
      L ${tx(110)} 116
      L ${tx(112)} 248
      Q 200 256 ${tx(288)} 248
      L ${tx(290)} 116
      L ${tx(326)} ${sleeveEndY + 14}
      L ${tx(sleeveEndRightX)} ${sleeveEndY}
      L ${tx(318)} 62
      C ${tx(302)} 52, ${tx(280)} 44, ${tx(258)} 38
      Q 200 62 ${tx(142)} 38 Z
      M ${tx(118)} 258
      Q 200 264 ${tx(282)} 258
      L ${tx(296)} ${bottomY}
      L ${tx(212)} ${bottomY}
      L 200 322
      L ${tx(188)} ${bottomY}
      L ${tx(104)} ${bottomY}
      Z
    `;
    const secondaryPanel = `
      M ${tx(118)} 258
      Q 200 264 ${tx(282)} 258
      L ${tx(296)} ${bottomY}
      L ${tx(212)} ${bottomY}
      L 200 322
      L ${tx(188)} ${bottomY}
      L ${tx(104)} ${bottomY} Z
    `;
    const leftSleeve = `
      M ${tx(142)} 38
      C ${tx(120)} 44, ${tx(98)} 52, ${tx(82)} 62
      L ${tx(sleeveEndLeftX)} ${sleeveEndY}
      L ${tx(74)} ${sleeveEndY + 14}
      L ${tx(110)} 116
      C ${tx(120)} 86, ${tx(132)} 60, ${tx(142)} 38 Z
    `;
    const rightSleeve = `
      M ${tx(258)} 38
      C ${tx(280)} 44, ${tx(302)} 52, ${tx(318)} 62
      L ${tx(sleeveEndRightX)} ${sleeveEndY}
      L ${tx(326)} ${sleeveEndY + 14}
      L ${tx(290)} 116
      C ${tx(280)} 86, ${tx(268)} 60, ${tx(258)} 38 Z
    `;
    const collar = `
      M ${tx(142)} 36 Q 200 66 ${tx(258)} 36 L ${tx(264)} 48 Q 200 78 ${tx(136)} 48 Z
      M ${tx(118)} 258 Q 200 264 ${tx(282)} 258 L ${tx(284)} 276 Q 200 282 ${tx(116)} 276 Z
    `;
    const sidePanels = `
      M ${tx(110)} 116 L ${tx(122)} 116 L ${tx(124)} 248 L ${tx(112)} 248 Z
      M ${tx(278)} 116 L ${tx(290)} 116 L ${tx(288)} 248 L ${tx(276)} 248 Z
      M ${tx(118)} 276 L ${tx(130)} 276 L ${tx(116)} ${bottomY} L ${tx(104)} ${bottomY} Z
      M ${tx(270)} 276 L ${tx(282)} 276 L ${tx(296)} ${bottomY} L ${tx(284)} ${bottomY} Z
    `;
    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M ${tx(142)} 38 L ${tx(110)} 116`,
        `M ${tx(258)} 38 L ${tx(290)} 116`,
        productId === "tracksuit" && !isBack ? `M 200 54 V 248` : "",
      ].filter(Boolean),
      tx,
      hasShortsZone: true,
    };
  }

  // 5. Basketball Jerseys (Sleeveless court singlet)
  if (productId === "basketball-jersey") {
    const neckDepth = isBack ? 86 : 112;
    const body = `
      M ${tx(138)} 42
      L ${tx(166)} 42
      Q 200 ${neckDepth} ${tx(234)} 42
      L ${tx(262)} 42
      C ${tx(268)} 96, ${tx(278)} 150, ${tx(304)} 180
      C ${tx(300)} 260, ${tx(302)} 336, ${tx(304)} 410
      Q 200 424 ${tx(96)} 410
      C ${tx(98)} 336, ${tx(100)} 260, ${tx(96)} 180
      C ${tx(122)} 150, ${tx(132)} 96, ${tx(138)} 42 Z
    `;
    const leftSleeve = `
      M ${tx(138)} 42 C ${tx(132)} 96, ${tx(122)} 150, ${tx(96)} 180 L ${tx(110)} 184 C ${tx(134)} 152, ${tx(144)} 96, ${tx(150)} 42 Z
    `;
    const rightSleeve = `
      M ${tx(262)} 42 C ${tx(268)} 96, ${tx(278)} 150, ${tx(304)} 180 L ${tx(290)} 184 C ${tx(266)} 152, ${tx(256)} 96, ${tx(250)} 42 Z
    `;
    const collar = `
      M ${tx(156)} 42 Q 200 ${neckDepth + 8} ${tx(244)} 42 L ${tx(234)} 42 Q 200 ${neckDepth - 6} ${tx(166)} 42 Z
    `;
    const sidePanels = `
      M ${tx(96)} 180 L ${tx(114)} 180 L ${tx(114)} 410 L ${tx(96)} 410 Z
      M ${tx(286)} 180 L ${tx(304)} 180 L ${tx(304)} 410 L ${tx(286)} 410 Z
    `;
    const secondaryPanel = `
      M ${tx(114)} 388 Q 200 402 ${tx(286)} 388 L ${tx(286)} 410 Q 200 424 ${tx(114)} 410 Z
    `;
    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M ${tx(114)} 180 V 410`,
        `M ${tx(286)} 180 V 410`,
      ],
      tx,
      hasShortsZone: false,
    };
  }

  // 6. Hoodies or Sweatshirts (Long-sleeve fleece silhouettes)
  if (productId === "hoodie" || productId === "sweatshirt") {
    const isHoodie = productId === "hoodie";
    const body = `
      M ${tx(140)} 40
      L ${tx(260)} 40
      C ${tx(288)} 52, ${tx(314)} 66, ${tx(334)} 88
      L ${tx(374)} 338
      L ${tx(330)} 348
      L ${tx(302)} 168
      L ${tx(300)} 412
      Q 200 422 ${tx(100)} 412
      L ${tx(98)} 168
      L ${tx(70)} 348
      L ${tx(26)} 338
      L ${tx(66)} 88
      C ${tx(86)} 66, ${tx(112)} 52, ${tx(140)} 40 Z
    `;
    const leftSleeve = `
      M ${tx(140)} 40
      C ${tx(112)} 52, ${tx(86)} 66, ${tx(66)} 88
      L ${tx(26)} 338
      L ${tx(70)} 348
      L ${tx(98)} 168
      C ${tx(108)} 118, ${tx(122)} 78, ${tx(140)} 40 Z
    `;
    const rightSleeve = `
      M ${tx(260)} 40
      C ${tx(288)} 52, ${tx(314)} 66, ${tx(334)} 88
      L ${tx(374)} 338
      L ${tx(330)} 348
      L ${tx(302)} 168
      C ${tx(292)} 118, ${tx(278)} 78, ${tx(260)} 40 Z
    `;
    const collar = isHoodie
      ? `M ${tx(134)} 44 C ${tx(138)} 12, ${tx(262)} 12, ${tx(266)} 44 Q 200 68 ${tx(134)} 44 Z`
      : `M ${tx(138)} 40 Q 200 72 ${tx(262)} 40 L ${tx(268)} 54 Q 200 86 ${tx(132)} 54 Z`;
    const sidePanels = `
      M ${tx(98)} 168 L ${tx(112)} 168 L ${tx(112)} 412 L ${tx(100)} 412 Z
      M ${tx(288)} 168 L ${tx(302)} 168 L ${tx(300)} 412 L ${tx(288)} 412 Z
      M ${tx(26)} 324 L ${tx(72)} 334 L ${tx(70)} 348 L ${tx(26)} 338 Z
      M ${tx(374)} 324 L ${tx(328)} 334 L ${tx(330)} 348 L ${tx(374)} 338 Z
    `;
    const secondaryPanel = isHoodie && !isBack
      ? `M ${tx(136)} 288 L ${tx(264)} 288 L ${tx(282)} 386 L ${tx(118)} 386 Z`
      : `M ${tx(100)} 388 Q 200 398 ${tx(300)} 388 L ${tx(300)} 412 Q 200 422 ${tx(100)} 412 Z`;

    return {
      body,
      secondaryPanel,
      leftSleeve,
      rightSleeve,
      collar,
      sidePanels,
      stitchPaths: [
        `M ${tx(140)} 40 C ${tx(122)} 78, ${tx(108)} 118, ${tx(98)} 168`,
        `M ${tx(260)} 40 C ${tx(278)} 78, ${tx(292)} 118, ${tx(302)} 168`,
        !isHoodie && !isBack ? `M ${tx(178)} 58 L 200 88 L ${tx(222)} 58` : "",
      ].filter(Boolean),
      tx,
      hasShortsZone: false,
    };
  }

  // 7. Short-sleeve tops: Football Jerseys, Training Shirts, Polo Shirts, Gym T-Shirts, Compression Shirts, Custom Teamwear
  const isPolo = productId === "polo-shirt";
  const isCompression = productId === "compression-shirt";
  const body = `
    M ${tx(136)} 46
    C ${tx(114)} 52, ${tx(92)} 60, ${tx(76)} 70
    L ${tx(22)} 132
    C ${tx(32)} 148, ${tx(48)} 162, ${tx(64)} 170
    L ${tx(98)} 134
    C ${tx(102)} 195, ${tx(105)} 255, ${tx(101)} 406
    Q 200 424 ${tx(299)} 406
    C ${tx(295)} 255, ${tx(298)} 195, ${tx(302)} 134
    L ${tx(336)} 170
    C ${tx(352)} 162, ${tx(368)} 148, ${tx(378)} 132
    L ${tx(324)} 70
    C ${tx(308)} 60, ${tx(286)} 52, ${tx(264)} 46
    Q 200 78 ${tx(136)} 46 Z
  `;
  const leftSleeve = `
    M ${tx(136)} 46
    C ${tx(114)} 52, ${tx(92)} 60, ${tx(76)} 70
    L ${tx(22)} 132
    C ${tx(32)} 148, ${tx(48)} 162, ${tx(64)} 170
    L ${tx(98)} 134
    C ${tx(112)} 102, ${tx(124)} 72, ${tx(136)} 46 Z
  `;
  const rightSleeve = `
    M ${tx(264)} 46
    C ${tx(286)} 52, ${tx(308)} 60, ${tx(324)} 70
    L ${tx(378)} 132
    C ${tx(368)} 148, ${tx(352)} 162, ${tx(336)} 170
    L ${tx(302)} 134
    C ${tx(288)} 102, ${tx(276)} 72, ${tx(264)} 46 Z
  `;
  const collar = isPolo
    ? `
      M ${tx(132)} 42 L ${tx(168)} 76 L 200 64 L ${tx(232)} 76 L ${tx(268)} 42 Q 200 56 ${tx(132)} 42 Z
      ${!isBack ? `M ${tx(193)} 64 H ${tx(207)} V 126 H ${tx(193)} Z` : ""}
    `
    : `
      M ${tx(134)} 44 Q 200 ${isBack ? 60 : 84} ${tx(266)} 44 L ${tx(260)} 56 Q 200 ${isBack ? 70 : 96} ${tx(140)} 56 Z
    `;
  const sidePanels = `
    M ${tx(98)} 134 L ${tx(112)} 134 L ${tx(114)} 408 L ${tx(101)} 406 Z
    M ${tx(288)} 134 L ${tx(302)} 134 L ${tx(299)} 406 L ${tx(286)} 408 Z
    M ${tx(22)} 132 C ${tx(32)} 148, ${tx(48)} 162, ${tx(64)} 170 L ${tx(70)} 162 C ${tx(54)} 154, ${tx(38)} 140, ${tx(28)} 124 Z
    M ${tx(378)} 132 C ${tx(368)} 148, ${tx(352)} 162, ${tx(336)} 170 L ${tx(330)} 162 C ${tx(346)} 154, ${tx(362)} 140, ${tx(372)} 124 Z
  `;
  const secondaryPanel =
    productId === "custom-teamwear"
      ? `M ${tx(98)} 112 L 200 166 L ${tx(302)} 112 L ${tx(302)} 148 L 200 202 L ${tx(98)} 148 Z`
      : `M ${tx(136)} 46 Q 200 78 ${tx(264)} 46 L ${tx(290)} 98 Q 200 124 ${tx(110)} 98 Z`;

  const stitchPaths = [
    `M ${tx(136)} 46 C ${tx(124)} 72, ${tx(112)} 102, ${tx(98)} 134`,
    `M ${tx(264)} 46 C ${tx(276)} 72, ${tx(288)} 102, ${tx(302)} 134`,
    isCompression
      ? `M ${tx(142)} 110 C ${tx(152)} 210, ${tx(152)} 310, ${tx(142)} 406 M ${tx(258)} 110 C ${tx(248)} 210, ${tx(248)} 310, ${tx(258)} 406`
      : "",
  ].filter(Boolean);

  return {
    body,
    secondaryPanel,
    leftSleeve,
    rightSleeve,
    collar,
    sidePanels,
    stitchPaths,
    tx,
    hasShortsZone: false,
  };
}

function GarmentSvgPreview({
  product,
  fabric,
  bodyColour,
  secondaryColour,
  sleeveColour,
  collarColour,
  sidePanelColour,
  pattern,
  fit,
  playerName,
  squadNumber,
  numberPlacement,
  initials,
  customPhrase,
  fontFamily,
  textColour,
  logoAsset,
  uploadedLogoUrl,
  decorationMethod,
  logoPos,
  logoScale,
  logoRotation,
  neckLabel,
  extras,
  angle,
  onDragLogo,
  elementPositions,
  onDragElement,
  mini = false,
}: {
  product: CustomizerProduct;
  fabric: string;
  bodyColour: string;
  secondaryColour: string;
  sleeveColour: string;
  collarColour: string;
  sidePanelColour: string;
  pattern: string;
  fit: string;
  playerName: string;
  squadNumber: string;
  numberPlacement: string;
  initials: string;
  customPhrase: string;
  fontFamily: string;
  textColour: string;
  logoAsset: string;
  uploadedLogoUrl: string | null;
  decorationMethod: string;
  logoPos: { x: number; y: number };
  logoScale: number;
  logoRotation: number;
  neckLabel: string;
  extras: string[];
  angle: number;
  onDragLogo?: (pos: { x: number; y: number }) => void;
  elementPositions?: CustomElementPositions;
  onDragElement?: (key: CustomElementKey, pos: { x: number; y: number }) => void;
  mini?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragTargetRef = useRef<CustomElementKey | null>(null);
  const getSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const matrix = svg.getScreenCTM();
    if (matrix) {
      const point = svg.createSVGPoint();
      point.x = clientX;
      point.y = clientY;
      return point.matrixTransform(matrix.inverse());
    }
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 400,
      y: ((clientY - rect.top) / rect.height) * 460,
    };
  };
  const startElementDrag = (key: CustomElementKey, e: React.PointerEvent<SVGGElement>) => {
    if (mini || !onDragElement || !svgRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    dragTargetRef.current = key;
    try {
      svgRef.current.setPointerCapture(e.pointerId);
    } catch {
      /* pointer capture not supported — fall back to root listeners */
    }
  };
  const moveElementDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    const key = dragTargetRef.current;
    if (!key || mini || !onDragElement) return;
    const point = getSvgPoint(e.clientX, e.clientY);
    if (!point) return;
    onDragElement(key, {
      x: Math.max(55, Math.min(345, Math.round(point.x))),
      y: Math.max(45, Math.min(420, Math.round(point.y))),
    });
  };
  const endElementDrag = (e?: React.PointerEvent<SVGSVGElement>) => {
    if (e && svgRef.current) {
      try {
        svgRef.current.releasePointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
    }
    dragTargetRef.current = null;
  };
  const uid = useMemo(() => (mini ? "mini" : "main"), [mini]);

  const normAngle = ((angle % 360) + 360) % 360;
  const isBack = normAngle >= 115 && normAngle <= 245;
  const isSide =
    (normAngle >= 65 && normAngle <= 115) ||
    (normAngle >= 245 && normAngle <= 295);
  const isQuarter = !isSide && normAngle !== 0 && normAngle !== 180;

  const geom = useMemo(
    () => buildGarmentGeometry(product.id, fit, isSide, isBack),
    [product.id, fit, isSide, isBack]
  );

  const scaleX = isSide ? 0.88 : isQuarter ? 0.93 : 1;
  const skewY =
    normAngle === 45 || normAngle === 225
      ? -1.8
      : normAngle === 315 || normAngle === 135
        ? 1.8
        : 0;

  const isBottomOnly =
    product.id === "football-shorts" ||
    product.id === "basketball-shorts" ||
    product.id === "leggings";

  const onPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    if (mini || !onDragLogo) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<SVGGElement>) => {
    if (!dragging || !onDragLogo) return;
    const point = getSvgPoint(e.clientX, e.clientY);
    if (!point) return;
    onDragLogo({
      x: Math.max(70, Math.min(330, Math.round(point.x))),
      y: Math.max(80, Math.min(390, Math.round(point.y))),
    });
  };

  const onPointerUp = (e: React.PointerEvent<SVGGElement>) => {
    if (dragging) {
      e.stopPropagation();
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* noop */
      }
      setDragging(false);
    }
  };
  const onPointerCancel = () => setDragging(false);

  const renderLogoBadge = () => {
    if (logoAsset === "none" && !uploadedLogoUrl) return null;
    const isEmbroidery = decorationMethod === "embroidery";
    const isHeatTransfer = decorationMethod === "heat-transfer";
    const contrast = textColour === "#141413" ? "#f4f1ea" : "#141413";

    return (
      <g
        transform={`translate(${logoPos.x} ${logoPos.y}) rotate(${logoRotation}) scale(${logoScale})`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        style={{
          cursor: !mini && onDragLogo ? (dragging ? "grabbing" : "grab") : "default",
        }}
        filter={
          isEmbroidery || isHeatTransfer ? `url(#emboss-${uid})` : undefined
        }
      >
        {/* Wider invisible hit area so the logo is easy to grab and drag */}
        <rect x="-34" y="-34" width="68" height="68" fill="transparent" />
        {isHeatTransfer && (
          <rect
            x="-23"
            y="-23"
            width="46"
            height="46"
            rx="6"
            fill="#141413"
            fillOpacity="0.88"
            stroke={collarColour}
            strokeWidth="1.6"
          />
        )}
        {uploadedLogoUrl ? (
          <g>
            <image
              href={uploadedLogoUrl}
              x="-24"
              y="-24"
              width="48"
              height="48"
              preserveAspectRatio="xMidYMid meet"
            />
            {isEmbroidery && (
              <rect
                x="-25"
                y="-25"
                width="50"
                height="50"
                rx="4"
                fill="none"
                stroke={collarColour}
                strokeWidth="1.4"
                strokeDasharray="2 1.5"
              />
            )}
          </g>
        ) : logoAsset === "meridian" ? (
          <g>
            <path
              d="M -18 15 V -15 L -2 3 L 14 -15 V 15"
              fill="none"
              stroke={contrast}
              strokeWidth="3.1"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M -10 15 L 19 -13 M 6 -13 H 19 V 0"
              fill="none"
              stroke={contrast}
              strokeWidth="2.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </g>
        ) : logoAsset === "shield" ? (
          <g>
            <path
              d="M 0 -20 L 17 -13 V 2 C 17 13 0 21 0 21 C 0 21 -17 13 -17 2 V -13 Z"
              fill={collarColour}
              stroke={contrast}
              strokeWidth="1.5"
              strokeDasharray={isEmbroidery ? "2.5 1" : undefined}
            />
            <path
              d="M 0 -14 L 11 -9 V 1 C 11 9 0 15 0 15 C 0 15 -11 9 -11 1 V -9 Z"
              fill="none"
              stroke={contrast}
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <text
              y="4"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-display)"
              fill={contrast}
            >
              FC
            </text>
          </g>
        ) : logoAsset === "wing" ? (
          <g>
            <path
              d="M -18 -4 L 4 -4 L 18 -12 L 8 4 L -12 4 Z"
              fill={collarColour}
            />
            <path
              d="M -14 4 L 6 4 L 14 0 L 4 10 L -16 10 Z"
              fill={collarColour}
              opacity="0.82"
            />
          </g>
        ) : (
          <g>
            <polygon
              points="0,-18 4.5,-6 17,-6 7,2 11,15 0,7 -11,15 -7,2 -17,-6 -4.5,-6"
              fill={collarColour}
              stroke={contrast}
              strokeWidth="0.9"
            />
          </g>
        )}
      </g>
    );
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 460"
      className="h-full w-full select-none touch-none"
      onPointerMove={moveElementDrag}
      onPointerUp={endElementDrag}
      onPointerCancel={endElementDrag}
      role="img"
      aria-label={`${product.name} live preview at ${normAngle} degrees`}
    >
      <defs>
        <clipPath id={`clip-${uid}-${product.id}`}>
          <path d={geom.body} />
        </clipPath>

        <pattern
          id={`pat-stripes-${uid}`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="0"
            y="0"
            width="20"
            height="40"
            fill={secondaryColour}
            fillOpacity="0.72"
          />
        </pattern>

        <pattern
          id={`pat-geo-${uid}`}
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 22 L22 0 L44 22 L22 44 Z"
            fill="none"
            stroke={secondaryColour}
            strokeOpacity="0.6"
            strokeWidth="2.2"
          />
          <polygon
            points="22,6 38,22 22,38 6,22"
            fill={secondaryColour}
            fillOpacity="0.28"
          />
        </pattern>

        <pattern
          id={`pat-sublimation-${uid}`}
          width="60"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 16 Q 15 0 30 16 T 60 16"
            fill="none"
            stroke={secondaryColour}
            strokeOpacity="0.65"
            strokeWidth="5"
          />
          <path
            d="M 0 26 Q 15 10 30 26 T 60 26"
            fill="none"
            stroke={sidePanelColour}
            strokeOpacity="0.38"
            strokeWidth="2.5"
          />
        </pattern>

        <pattern
          id={`pat-custom-${uid}`}
          width="48"
          height="48"
          patternTransform="rotate(-28)"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="0"
            y="0"
            width="16"
            height="48"
            fill={secondaryColour}
            fillOpacity="0.65"
          />
          <path
            d="M 24 34 V 14 L 34 24 L 44 14 V 34"
            fill="none"
            stroke={collarColour}
            strokeOpacity="0.45"
            strokeWidth="1.8"
          />
        </pattern>

        <pattern
          id={`tx-poly-performance-${uid}`}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 4 L4 0"
            stroke="#000"
            strokeOpacity="0.06"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern
          id={`tx-mesh-${uid}`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.8" cy="1.8" r="1" fill="#000" fillOpacity="0.16" />
          <circle cx="4.8" cy="4.8" r="1" fill="#000" fillOpacity="0.16" />
        </pattern>
        <pattern
          id={`tx-interlock-${uid}`}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 2.5 H5 M2.5 0 V5"
            stroke="#000"
            strokeOpacity="0.05"
            strokeWidth="0.6"
          />
        </pattern>
        <pattern
          id={`tx-cotton-${uid}`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M3 0 L6 3 L3 6 L0 3 Z"
            fill="none"
            stroke="#000"
            strokeOpacity="0.09"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern
          id={`tx-fleece-${uid}`}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 5 L5 0"
            stroke="#fff"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
          <path
            d="M0 3 L3 0"
            stroke="#000"
            strokeOpacity="0.09"
            strokeWidth="0.9"
          />
        </pattern>
        <pattern
          id={`tx-compression-${uid}`}
          width="5"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 L2.5 4 L5 0"
            fill="none"
            stroke="#000"
            strokeOpacity="0.12"
          />
        </pattern>

        <filter
          id={`emboss-${uid}`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="1.5"
            stdDeviation="1.2"
            floodColor="#000"
            floodOpacity="0.42"
          />
        </filter>

        <linearGradient id={`cyl-shade-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.28" />
          <stop offset="14%" stopColor="#000" stopOpacity="0.06" />
          <stop offset="32%" stopColor="#fff" stopOpacity="0.09" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="68%" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="86%" stopColor="#000" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>

        <linearGradient id={`vert-shade-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="25%" stopColor="#fff" stopOpacity="0" />
          <stop offset="78%" stopColor="#000" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.24" />
        </linearGradient>

        <linearGradient id={`drape-fold-${uid}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="22%" stopColor="#000" stopOpacity="0.08" />
          <stop offset="26%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="48%" stopColor="#000" stopOpacity="0.05" />
          <stop offset="53%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="76%" stopColor="#000" stopOpacity="0.09" />
          <stop offset="80%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </linearGradient>

        <filter id={`floor-shadow-${uid}`}>
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <ellipse
        cx="200"
        cy="440"
        rx={isSide ? 74 : 118}
        ry="10"
        fill="#000"
        opacity="0.18"
        filter={`url(#floor-shadow-${uid})`}
      />

      <g
        transform={`translate(200 230) scale(${scaleX} 1) skewY(${skewY}) translate(-200 -230)`}
      >
        {!isBack && !isBottomOnly && (
          <g>
            <path
              d={
                product.id === "basketball-jersey" ||
                product.id === "sports-bra"
                  ? `M ${geom.tx(166)} 42 Q 200 106 ${geom.tx(234)} 42 Q 200 54 ${geom.tx(166)} 42 Z`
                  : `M ${geom.tx(136)} 44 Q 200 78 ${geom.tx(264)} 44 Q 200 54 ${geom.tx(136)} 44 Z`
              }
              fill={bodyColour}
              filter="brightness(0.62)"
            />
          </g>
        )}

        <g clipPath={`url(#clip-${uid}-${product.id})`}>
          {/* 1. Primary Garment Colour */}
          <rect
            x="0"
            y="0"
            width="400"
            height="460"
            fill={bodyColour}
            style={{ transition: "fill 0.35s var(--ease)" }}
          />

          {/* 2. Secondary Garment Zone */}
          <path
            d={geom.secondaryPanel}
            fill={secondaryColour}
            fillOpacity={pattern === "solid" ? 0.85 : 0.45}
            style={{ transition: "fill 0.35s var(--ease)" }}
          />

          {/* 3. Pattern Overlays */}
          {pattern === "stripes" && (
            <rect
              x="0"
              y="0"
              width="400"
              height="460"
              fill={`url(#pat-stripes-${uid})`}
            />
          )}
          {pattern === "geometric" && (
            <rect
              x="0"
              y="0"
              width="400"
              height="460"
              fill={`url(#pat-geo-${uid})`}
            />
          )}
          {pattern === "sublimation" && (
            <rect
              x="0"
              y="0"
              width="400"
              height="460"
              fill={`url(#pat-sublimation-${uid})`}
            />
          )}
          {pattern === "custom" && (
            <rect
              x="0"
              y="0"
              width="400"
              height="460"
              fill={`url(#pat-custom-${uid})`}
            />
          )}

          {/* 4. Sleeves Zone */}
          <path
            d={geom.leftSleeve}
            fill={sleeveColour}
            style={{ transition: "fill 0.35s var(--ease)" }}
          />
          <path
            d={geom.rightSleeve}
            fill={sleeveColour}
            style={{ transition: "fill 0.35s var(--ease)" }}
          />

          {/* 5. Side Panels Zone */}
          <path
            d={geom.sidePanels}
            fill={sidePanelColour}
            fillOpacity="0.92"
            style={{ transition: "fill 0.35s var(--ease)" }}
          />

          {/* 6. Collar / Waistband Zone */}
          <path
            d={geom.collar}
            fill={collarColour}
            style={{ transition: "fill 0.35s var(--ease)" }}
          />

          {/* Polo Buttons if Polo Shirt */}
          {product.id === "polo-shirt" && !isBack && !isSide && (
            <g fill={bodyColour} stroke={collarColour} strokeWidth="0.8">
              <circle cx="200" cy="78" r="2.3" />
              <circle cx="200" cy="94" r="2.3" />
              <circle cx="200" cy="110" r="2.3" />
            </g>
          )}

          {/* Hoodie Drawcords if Hoodie */}
          {product.id === "hoodie" && !isBack && !isSide && (
            <g
              stroke={collarColour}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M 186 58 C 184 82, 185 104, 186 122" />
              <path d="M 214 58 C 216 82, 215 104, 214 122" />
            </g>
          )}

          {/* 7. Personalisation & Crest Layer */}
          {!isSide && (
            <g>
              {!isBack && (
                <>
                  {customPhrase.trim() && !isBottomOnly && (
                    <g onPointerDown={(e) => startElementDrag("phrase", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                    <rect
                      x={(elementPositions?.phrase.x ?? 200) - 70}
                      y={(elementPositions?.phrase.y ?? (product.id === "complete-kit" ? 148 : 206)) - 18}
                      width="140"
                      height="26"
                      fill="transparent"
                    />
                    <text
                      x={elementPositions?.phrase.x ?? 200}
                      y={elementPositions?.phrase.y ?? (product.id === "complete-kit" ? 148 : 206)}
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="700"
                      letterSpacing="2.5"
                      fontFamily={fontFamily}
                      fill={textColour}
                      style={{ pointerEvents: "none" }}
                    >
                      {customPhrase.trim().toUpperCase()}
                    </text>
                    </g>
                  )}

                  {(numberPlacement === "front" ||
                    numberPlacement === "both") &&
                    squadNumber.trim() &&
                    !isBottomOnly && (
                      <g onPointerDown={(e) => startElementDrag("frontNumber", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                      <rect
                        x={(elementPositions?.frontNumber.x ?? 200) - 50}
                        y={(elementPositions?.frontNumber.y ?? (product.id === "complete-kit" ? 196 : customPhrase.trim() ? 266 : 246)) - 48}
                        width="100"
                        height="56"
                        fill="transparent"
                      />
                      <text
                        x={elementPositions?.frontNumber.x ?? 200}
                        y={elementPositions?.frontNumber.y ?? (product.id === "complete-kit" ? 196 : customPhrase.trim() ? 266 : 246)}
                        textAnchor="middle"
                        fontSize={product.id === "complete-kit" ? "44" : "58"}
                        fontWeight="700"
                        fontFamily={fontFamily}
                        fill={textColour}
                        style={{ pointerEvents: "none" }}
                      >
                        {squadNumber.trim()}
                      </text>
                      </g>
                    )}

                  {(numberPlacement === "shorts" ||
                    numberPlacement === "both") &&
                    squadNumber.trim() &&
                    geom.hasShortsZone && (
                      <g onPointerDown={(e) => startElementDrag("shortsNumber", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                      <rect
                        x={(elementPositions?.shortsNumber.x ?? geom.tx(144)) - 32}
                        y={(elementPositions?.shortsNumber.y ?? (product.id === "complete-kit" || product.id === "tracksuit" || product.id === "cricket-uniform" ? 358 : 288)) - 28}
                        width="64"
                        height="34"
                        fill="transparent"
                      />
                      <text
                        x={elementPositions?.shortsNumber.x ?? geom.tx(144)}
                        y={elementPositions?.shortsNumber.y ?? (product.id === "complete-kit" || product.id === "tracksuit" || product.id === "cricket-uniform" ? 358 : 288)}
                        textAnchor="middle"
                        fontSize="28"
                        fontWeight="700"
                        fontFamily={fontFamily}
                        fill={textColour}
                        style={{ pointerEvents: "none" }}
                      >
                        {squadNumber.trim()}
                      </text>
                      </g>
                    )}

                  {initials.trim() && (
                    <g onPointerDown={(e) => startElementDrag("initials", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                    <rect
                      x={(elementPositions?.initials.x ?? geom.tx(152)) - 34}
                      y={(elementPositions?.initials.y ?? (isBottomOnly ? 142 : 148)) - 14}
                      width="68"
                      height="20"
                      fill="transparent"
                    />
                    <text
                      x={elementPositions?.initials.x ?? geom.tx(152)}
                      y={elementPositions?.initials.y ?? (isBottomOnly ? 142 : 148)}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      letterSpacing="2"
                      fontFamily="var(--font-mono)"
                      fill={textColour}
                      style={{ pointerEvents: "none" }}
                    >
                      {initials.trim().toUpperCase()}
                    </text>
                    </g>
                  )}

                  {logoPos.y > 105 && renderLogoBadge()}
                </>
              )}

              {isBack && (
                <>
                  {logoPos.y <= 105 && renderLogoBadge()}
                  {playerName.trim() && !isBottomOnly && (
                    <g onPointerDown={(e) => startElementDrag("playerName", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                    <rect
                      x={(elementPositions?.playerName.x ?? 200) - 90}
                      y={(elementPositions?.playerName.y ?? (product.id === "complete-kit" ? 108 : 132)) - 22}
                      width="180"
                      height="30"
                      fill="transparent"
                    />
                    <text
                      x={elementPositions?.playerName.x ?? 200}
                      y={elementPositions?.playerName.y ?? (product.id === "complete-kit" ? 108 : 132)}
                      textAnchor="middle"
                      fontSize={product.id === "complete-kit" ? "18" : "23"}
                      fontWeight="700"
                      letterSpacing="3.5"
                      fontFamily={fontFamily}
                      fill={textColour}
                      style={{ pointerEvents: "none" }}
                    >
                      {playerName.trim().toUpperCase()}
                    </text>
                    </g>
                  )}
                  {(numberPlacement === "back" ||
                    numberPlacement === "both") &&
                    squadNumber.trim() &&
                    !isBottomOnly && (
                      <g onPointerDown={(e) => startElementDrag("backNumber", e)} style={{ cursor: !mini && onDragElement ? "grab" : "default" }}>
                      <rect
                        x={(elementPositions?.backNumber.x ?? 200) - 60}
                        y={(elementPositions?.backNumber.y ?? (product.id === "complete-kit" ? 196 : 262)) - 90}
                        width="120"
                        height="100"
                        fill="transparent"
                      />
                      <text
                        x={elementPositions?.backNumber.x ?? 200}
                        y={elementPositions?.backNumber.y ?? (product.id === "complete-kit" ? 196 : 262)}
                        textAnchor="middle"
                        fontSize={product.id === "complete-kit" ? "76" : "116"}
                        fontWeight="700"
                        fontFamily={fontFamily}
                        fill={textColour}
                        style={{ pointerEvents: "none" }}
                      >
                        {squadNumber.trim()}
                      </text>
                      </g>
                    )}
                </>
              )}
            </g>
          )}

          {/* 8. Fabric Micro-Texture Layer */}
          <rect
            x="0"
            y="0"
            width="400"
            height="460"
            fill={`url(#tx-${fabric}-${uid})`}
          />

          {/* 9. 3D Lighting & Drape Folds */}
          <rect
            x="0"
            y="0"
            width="400"
            height="460"
            fill={`url(#cyl-shade-${uid})`}
          />
          <rect
            x="0"
            y="0"
            width="400"
            height="460"
            fill={`url(#vert-shade-${uid})`}
          />
          <rect
            x="0"
            y="0"
            width="400"
            height="460"
            fill={`url(#drape-fold-${uid})`}
          />

          {/* 10. Garment Seam & Flatlock Stitching Details */}
          <g
            fill="none"
            stroke="#000"
            strokeOpacity="0.28"
            strokeWidth="1.1"
            strokeDasharray="2.5 2"
          >
            {geom.stitchPaths.map((d, idx) => (
              <path key={idx} d={d} />
            ))}
          </g>
        </g>

        {/* Outer Silhouette Crisp Contour */}
        <path
          d={geom.body}
          fill="none"
          stroke="#000"
          strokeOpacity="0.38"
          strokeWidth="1.2"
        />

        {/* Neck Label */}
        {!isBack && !isSide && neckLabel !== "No label" && (
          <g
            transform={`translate(200 ${isBottomOnly ? 84 : 52})`}
          >
            <rect
              x="-14"
              y="-7"
              width="28"
              height="14"
              fill={neckLabel.startsWith("Woven") ? "#f4f1ea" : bodyColour}
              stroke="#00000040"
              strokeWidth="0.8"
            />
            <text
              y="3.5"
              textAnchor="middle"
              fontSize="7.5"
              fontFamily="var(--font-mono)"
              fill={neckLabel.startsWith("Woven") ? "#121211" : textColour}
            >
              MAW
            </text>
          </g>
        )}

        {/* Side-seam flag label */}
        {extras.includes("Side-seam flag label") && !isSide && (
          <g
            transform={`translate(${geom.tx(isBottomOnly ? 318 : 299)} ${isBottomOnly ? 308 : 374})`}
          >
            <rect
              x="-2"
              y="-4"
              width="11"
              height="20"
              fill={collarColour}
              stroke="#00000040"
              strokeWidth="0.6"
            />
          </g>
        )}

        {/* Hang tag: tethered to the garment seam/collar rather than floating below it */}
        {extras.includes("Hang tag") && !isBack && !mini && (() => {
          const tagAnchor = product.id === "sports-bra"
            ? { x: geom.tx(158), y: 66, dx: -18, dy: 20 }
            : isBottomOnly
              ? { x: geom.tx(282), y: 82, dx: 18, dy: 20 }
              : { x: geom.tx(164), y: 48, dx: -18, dy: 22 };
          return (
            <g transform={`translate(${tagAnchor.x} ${tagAnchor.y})`}>
              <circle cx="0" cy="0" r="2.2" fill="#b3a077" stroke="#f4f1ea" strokeWidth="0.8" />
              <path d={`M0 0 Q ${tagAnchor.dx * 0.45} ${tagAnchor.dy * 0.45} ${tagAnchor.dx} ${tagAnchor.dy}`} fill="none" stroke="#b3a077" strokeWidth="1.35" />
              <g transform={`translate(${tagAnchor.dx} ${tagAnchor.dy}) rotate(-12)`}>
                <path d="M-13 0 H13 L11 34 H-11 Z" fill="#f4f1ea" stroke="#00000040" strokeWidth="0.8" />
                <circle cx="0" cy="5" r="1.8" fill="#b3a077" />
                <text y="23" textAnchor="middle" fontSize="5.8" fontFamily="var(--font-mono)" fill="#121211">MAW</text>
              </g>
            </g>
          );
        })()}

      </g>
    </svg>
  );
}

function OptionButton({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "border px-3.5 py-2.5 text-left text-sm transition-all duration-300",
        active
          ? "border-silver bg-noir text-ivory"
          : "border-silver/20 bg-transparent text-ivory/80 hover:border-silver/60",
        className
      )}
    >
      {children}
    </button>
  );
}

function ColourSwatchRow({
  list,
  value,
  onChange,
  label,
}: {
  list: { name: string; hex: string }[];
  value: string;
  onChange: (hex: string) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      {list.map((c) => {
        const selected = value.toLowerCase() === c.hex.toLowerCase();
        return (
          <button
            key={c.hex}
            type="button"
            onClick={() => onChange(c.hex)}
            aria-label={c.name}
            aria-pressed={selected}
            title={c.name}
            className={cn(
              "h-8 w-8 rounded-full border border-silver/20 outline-offset-2 transition-transform duration-200 hover:scale-110",
              selected && "ring-2 ring-cobalt ring-offset-2 ring-offset-sand"
            )}
            style={{ background: c.hex }}
          />
        );
      })}
      <label
        title={`Custom ${label}`}
        className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-dashed border-silver/40 font-mono text-[9px] text-ivory/70 hover:border-silver"
      >
        <span>HEX</span>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`Custom ${label}`}
          className="sr-only"
        />
      </label>
    </div>
  );
}

export function CustomizationStudioSection({
  externalProductId,
}: {
  externalProductId?: { id: string; n: number } | null;
}) {
  const [step, setStep] = useState(0);
  const stepButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stepNavRef = useRef<HTMLDivElement | null>(null);
  const [groupFilter, setGroupFilter] = useState<string>("All");
  const [productId, setProductId] = useState("football-jersey");
  const [fabricId, setFabricId] = useState("poly-performance");

  // 5 independent garment color zones
  const [bodyColour, setBodyColour] = useState(PRIMARY_COLOURS[1].hex);
  const [secondaryColour, setSecondaryColour] = useState(PRIMARY_COLOURS[2].hex);
  const [sleeveColour, setSleeveColour] = useState(PRIMARY_COLOURS[1].hex);
  const [collarColour, setCollarColour] = useState(ACCENT_COLOURS[0].hex);
  const [sidePanelColour, setSidePanelColour] = useState(ACCENT_COLOURS[0].hex);

  const [patternId, setPatternId] = useState("stripes");
  const [fitId, setFitId] = useState("regular");
  const [size, setSize] = useState<string>("L");

  const [playerName, setPlayerName] = useState("MERIDIAN");
  const [squadNumber, setSquadNumber] = useState("10");
  const [numberPlacement, setNumberPlacement] = useState("back");
  const [initials, setInitials] = useState("MAW");
  const [customPhrase, setCustomPhrase] = useState("");
  const [fontId, setFontId] = useState("block");
  const [textColour, setTextColour] = useState(ACCENT_COLOURS[1].hex);

  const [logoAsset, setLogoAsset] = useState("shield");
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [decorationMethod, setDecorationMethod] = useState("embroidery");
  const [logoPos, setLogoPos] = useState({ x: 248, y: 146 });
  const [logoScale, setLogoScale] = useState(1);
  const [logoRotation, setLogoRotation] = useState(0);
  const [elementPositions, setElementPositions] = useState<CustomElementPositions>({
    phrase: { x: 200, y: 206 },
    frontNumber: { x: 200, y: 246 },
    shortsNumber: { x: 144, y: 288 },
    initials: { x: 152, y: 148 },
    playerName: { x: 200, y: 132 },
    backNumber: { x: 200, y: 262 },
  });

  const [neckLabel, setNeckLabel] = useState(NECK_LABELS[0]);
  const [extras, setExtras] = useState<string[]>(["Hang tag"]);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    // Center the active step button horizontally WITHIN the step strip only.
    // Never call scrollIntoView here — its block:"nearest" would scroll the
    // whole page vertically and land a fresh visitor on this section instead
    // of the hero banner.
    const nav = stepNavRef.current;
    const btn = stepButtonRefs.current[step];
    if (!nav || !btn) return;
    const target =
      btn.offsetLeft - (nav.clientWidth - btn.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [step]);

  // On desktop / trackpad, a vertical wheel scroll over the step strip should
  // advance the strip horizontally so every step (Logo & Branding, Personalise,
  // Size & Fit, ...) is reachable without a horizontal scrollbar drag.
  useEffect(() => {
    const nav = stepNavRef.current;
    if (!nav) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const atStart = nav.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd =
        nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      nav.scrollLeft += e.deltaY;
    };
    nav.addEventListener("wheel", onWheel, { passive: false });
    return () => nav.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (externalProductId?.id) {
      setProductId(externalProductId.id);
      setStep(0);
    }
  }, [externalProductId]);

  const product = useMemo(
    () =>
      CUSTOMIZER_PRODUCTS.find((p) => p.id === productId) ||
      CUSTOMIZER_PRODUCTS[0],
    [productId]
  );

  useEffect(() => {
    if (!product.supportedFabrics.includes(fabricId)) {
      setFabricId(product.defaultFabric);
    }
  }, [product, fabricId]);

  const fabricSpec = FABRICS[fabricId] || FABRICS["poly-performance"];
  const patternSpec = PATTERNS.find((p) => p.id === patternId) || PATTERNS[0];
  const fitSpec = FITS.find((f) => f.id === fitId) || FITS[0];
  const fontSpec =
    TYPOGRAPHY_STYLES.find((f) => f.id === fontId) || TYPOGRAPHY_STYLES[0];
  const decoSpec =
    DECORATION_METHODS.find((d) => d.id === decorationMethod) ||
    DECORATION_METHODS[0];

  const findColorName = (hex: string) =>
    [...PRIMARY_COLOURS, ...ACCENT_COLOURS].find(
      (c) => c.hex.toLowerCase() === hex.toLowerCase()
    )?.name || hex.toUpperCase();

  const configReference = useMemo(
    () =>
      `CFG-${product.id.slice(0, 3).toUpperCase()}-${fabricId.slice(0, 3).toUpperCase()}-${fitId.slice(0, 1).toUpperCase()}${size}-${patternId.slice(0, 3).toUpperCase()}`,
    [product.id, fabricId, fitId, size, patternId]
  );

  const summaryRows = [
    ["Product", `${product.name} (${fitSpec.name}, Size ${size})`],
    ["Fabric", `${fabricSpec.name} · ${fabricSpec.gsm}`],
    [
      "Colourways",
      `Primary: ${findColorName(bodyColour)} · Secondary: ${findColorName(secondaryColour)} · Sleeves: ${findColorName(sleeveColour)} · Collar: ${findColorName(collarColour)} · Panels: ${findColorName(sidePanelColour)}`,
    ],
    ["Pattern", `${patternSpec.name} (${patternSpec.method})`],
    [
      "Branding",
      `${uploadedLogoUrl ? `Uploaded Logo (${uploadedFileName || "Custom"})` : CREST_PRESETS.find((c) => c.id === logoAsset)?.name || "None"} via ${decoSpec.name}`,
    ],
    [
      "Personalise",
      [
        playerName ? `Name: ${playerName}` : null,
        squadNumber && numberPlacement !== "none"
          ? `No. ${squadNumber} (${numberPlacement})`
          : null,
        initials ? `Initials: ${initials}` : null,
        customPhrase ? `Chest Text: "${customPhrase}"` : null,
      ]
        .filter(Boolean)
        .join(" · ") || "None",
    ],
  ];

  const toggleExtra = (item: string) => {
    setExtras((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedLogoUrl(reader.result);
        setUploadedFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setProductId("football-jersey");
    setFabricId("poly-performance");
    setBodyColour(PRIMARY_COLOURS[1].hex);
    setSecondaryColour(PRIMARY_COLOURS[2].hex);
    setSleeveColour(PRIMARY_COLOURS[1].hex);
    setCollarColour(ACCENT_COLOURS[0].hex);
    setSidePanelColour(ACCENT_COLOURS[0].hex);
    setPatternId("stripes");
    setFitId("regular");
    setSize("L");
    setPlayerName("MERIDIAN");
    setSquadNumber("10");
    setNumberPlacement("back");
    setInitials("MAW");
    setCustomPhrase("");
    setFontId("block");
    setTextColour(ACCENT_COLOURS[1].hex);
    setLogoAsset("shield");
    setUploadedLogoUrl(null);
    setUploadedFileName("");
    setDecorationMethod("embroidery");
    setLogoPos({ x: 248, y: 146 });
    setLogoScale(1);
    setLogoRotation(0);
    setElementPositions({
      phrase: { x: 200, y: 206 }, frontNumber: { x: 200, y: 246 },
      shortsNumber: { x: 144, y: 288 }, initials: { x: 152, y: 148 },
      playerName: { x: 200, y: 132 }, backNumber: { x: 200, y: 262 },
    });
    setNeckLabel(NECK_LABELS[0]);
    setExtras(["Hang tag"]);
    setAngle(0);
    setStep(0);
  };

  const handleSendToQuote = () => {
    const details =
      `Garment: ${product.name}\nFabric: ${fabricSpec.name} (${fabricSpec.gsm})\n` +
      summaryRows.map(([k, v]) => `${k}: ${v}`).join("\n") +
      `\nTrims: ${[neckLabel, ...extras].join(", ")}.`;
    const subject = encodeURIComponent(`Garment customization enquiry — ${product.name}`);
    const body = encodeURIComponent(`Hello WIRA,\n\nI would like to discuss this garment design.\n\n${details}\n\nPlease let me know the next steps.`);
    window.location.href = `mailto:zenithwira@gmail.com?subject=${subject}&body=${body}`;
  };

  const currentAngleLabel = angle === 180 ? "Back View" : "Front View";
  const oppositeAngle = angle === 180 ? 0 : 180;

  const filteredProducts =
    groupFilter === "All"
      ? CUSTOMIZER_PRODUCTS
      : CUSTOMIZER_PRODUCTS.filter((p) => p.group === groupFilter);

  return (
    <section
      id="customise"
      aria-labelledby="custom-title"
      className="bg-deep py-28 text-ivory md:py-40"
    >
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <WordHeading
              id="custom-title"
              text={"Design it.\n*Then build it.*"}
              accentClass="text-cobalt"
              className="text-[clamp(3rem,8.5vw,8rem)] leading-[0.92]"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Front / Back Garment Preview */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="relative lg:sticky lg:top-24">
              <div className="relative aspect-[4/6.4] overflow-hidden bg-noir select-none sm:aspect-[4/4.4]">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 38%, #fbf9f4, #e9e3d6 75%)",
                  }}
                />

                <div
                  key={product.id}
                  className="absolute inset-x-[8%] top-[15%] bottom-[42%] z-0 pb-0 animate-[fadeUp_.65s_var(--ease)_both] sm:inset-x-[7%] sm:top-[7%] sm:bottom-[30%] sm:pb-8"
                >
                  <GarmentSvgPreview
                    product={product}
                    fabric={fabricId}
                    bodyColour={bodyColour}
                    secondaryColour={secondaryColour}
                    sleeveColour={sleeveColour}
                    collarColour={collarColour}
                    sidePanelColour={sidePanelColour}
                    pattern={patternId}
                    fit={fitId}
                    playerName={playerName}
                    squadNumber={squadNumber}
                    numberPlacement={numberPlacement}
                    initials={initials}
                    customPhrase={customPhrase}
                    fontFamily={fontSpec.family}
                    textColour={textColour}
                    logoAsset={logoAsset}
                    uploadedLogoUrl={uploadedLogoUrl}
                    decorationMethod={decorationMethod}
                    logoPos={logoPos}
                    logoScale={logoScale}
                    logoRotation={logoRotation}
                    neckLabel={neckLabel}
                    extras={extras}
                    angle={angle}
                    onDragLogo={setLogoPos}
                    elementPositions={elementPositions}
                    onDragElement={(key, pos) => setElementPositions((prev) => ({ ...prev, [key]: pos }))}
                  />
                </div>

                <div className="absolute left-3 top-3 z-10 max-w-[38%] text-[9px] font-mono uppercase leading-relaxed tracking-[0.12em] text-ivory/65 sm:left-5 sm:top-5 sm:text-[10px]">
                  Two-sided preview · {currentAngleLabel}
                </div>

                <div className="absolute right-3 top-3 z-10 max-w-[52%] text-right text-[9px] font-mono uppercase leading-relaxed tracking-[0.1em] text-ivory/65 sm:right-5 sm:top-5 sm:text-[10px]">
                  <div>{product.name}</div>
                  <div className="mt-0.5 text-[9px] text-cobalt">
                    {fitSpec.name} · Size {size} · {fabricSpec.gsm}
                  </div>
                </div>

                {/* Front / Back Quick Toggle PIP */}
                <button
                  type="button"
                  onClick={() => setAngle(oppositeAngle)}
                  title="Switch between Front and Back views"
                  className="group absolute right-5 top-16 hidden h-28 w-24 flex-col items-center justify-between border border-silver/15 bg-noir/90 p-1.5 shadow-sm backdrop-blur transition-colors hover:border-silver/50 sm:flex"
                >
                  <div className="h-20 w-full">
                    <GarmentSvgPreview
                      product={product}
                      fabric={fabricId}
                      bodyColour={bodyColour}
                      secondaryColour={secondaryColour}
                      sleeveColour={sleeveColour}
                      collarColour={collarColour}
                      sidePanelColour={sidePanelColour}
                      pattern={patternId}
                      fit={fitId}
                      playerName={playerName}
                      squadNumber={squadNumber}
                      numberPlacement={numberPlacement}
                      initials={initials}
                      customPhrase={customPhrase}
                      fontFamily={fontSpec.family}
                      textColour={textColour}
                      logoAsset={logoAsset}
                      uploadedLogoUrl={uploadedLogoUrl}
                      decorationMethod={decorationMethod}
                      logoPos={logoPos}
                      logoScale={logoScale}
                      logoRotation={logoRotation}
                      neckLabel={neckLabel}
                      extras={extras}
                      angle={oppositeAngle}
                      elementPositions={elementPositions}
                      mini
                    />
                  </div>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ivory/65 group-hover:text-ivory">
                    {oppositeAngle === 180 ? "Back View ↻" : "Front View ↻"}
                  </span>
                </button>

                {/* Dedicated front/back controls panel: separated from garment preview */}
                <div className="absolute inset-x-0 bottom-0 z-[5] h-[36%] border-t border-silver/10 bg-noir/95 px-4 pt-3 sm:h-[25%] sm:px-5 sm:pt-4">
                  <div role="group" aria-label="Garment view" className="grid grid-cols-2 gap-2">
                    {[{ deg: 0, label: "Front View" }, { deg: 180, label: "Back View" }].map((view) => (
                      <button
                        key={view.deg}
                        type="button"
                        onClick={() => setAngle(view.deg)}
                        aria-pressed={angle === view.deg}
                        className={cn(
                          "min-h-10 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors sm:min-h-11 sm:text-xs",
                          angle === view.deg
                            ? "border-silver bg-noir text-ivory"
                            : "border-silver/20 bg-noir text-ivory/70 hover:border-silver"
                        )}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="absolute inset-x-4 bottom-2 z-10 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-3">
                  <div>
                    <div className="eyebrow text-[9.5px] text-ivory/50">
                      Config. Reference
                    </div>
                    <div className="font-mono text-xs">{configReference}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="eyebrow border border-silver/25 px-3 py-1.5 text-[10px] transition-colors hover:bg-noir hover:text-ivory"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Step-by-Step Studio Controls */}
          <Reveal className="min-w-0 lg:col-span-5" delay={100}>
            <div className="flex items-stretch gap-1">
              <button
                type="button"
                onClick={() => {
                  const nav = stepNavRef.current;
                  if (nav) nav.scrollBy({ left: -180, behavior: "smooth" });
                }}
                aria-label="Scroll steps left"
                className="hidden shrink-0 items-center justify-center border border-silver/15 px-2 text-ivory/70 transition-colors hover:border-silver hover:text-ivory md:flex"
              >
                ‹
              </button>
              <nav
                ref={stepNavRef}
                aria-label="Customisation steps"
                className="thin-scroll -mx-1 flex w-full min-w-0 max-w-full flex-1 touch-pan-x gap-1 overflow-x-auto overscroll-x-contain border-b border-silver/15 px-1"
              >
                {STUDIO_STEPS.map((label, idx) => (
                  <button
                    key={label}
                    ref={(el) => { stepButtonRefs.current[idx] = el; }}
                    type="button"
                    onClick={() => setStep(idx)}
                    aria-current={step === idx ? "step" : undefined}
                    className={cn(
                      "eyebrow relative shrink-0 px-3 py-4 text-[10px] transition-colors",
                      step === idx
                        ? "text-ivory font-semibold"
                        : "text-ivory/50 hover:text-ivory/80"
                    )}
                  >
                    <span className="mr-1.5 opacity-50">0{idx + 1}</span>
                    {label}
                    <span
                      className={cn(
                        "absolute inset-x-3 bottom-[-1px] h-[2px] origin-left bg-noir transition-transform duration-500",
                        step === idx ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </button>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => {
                  const nav = stepNavRef.current;
                  if (nav) nav.scrollBy({ left: 180, behavior: "smooth" });
                }}
                aria-label="Scroll steps right"
                className="hidden shrink-0 items-center justify-center border border-silver/15 px-2 text-ivory/70 transition-colors hover:border-silver hover:text-ivory md:flex"
              >
                ›
              </button>
            </div>

            <div
              className="min-h-[340px] min-w-0 max-w-full py-7"
              role="region"
              aria-label={`${STUDIO_STEPS[step]} controls`}
              aria-live="polite"
            >
              {/* STEP 0: PRODUCT SELECTION (16 GARMENTS) */}
              {step === 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5 pb-1">
                    {["All", "Match & Team", "Training & Outer", "Gym & Compression"].map(
                      (grp) => (
                        <button
                          key={grp}
                          type="button"
                          onClick={() => setGroupFilter(grp)}
                          className={cn(
                            "border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                            groupFilter === grp
                              ? "border-silver bg-noir text-ivory"
                              : "border-silver/20 text-ivory/70 hover:border-silver/60"
                          )}
                        >
                          {grp}
                        </button>
                      )
                    )}
                  </div>
                  <div className="grid max-h-[320px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 thin-scroll">
                    {filteredProducts.map((item) => (
                      <OptionButton
                        key={item.id}
                        active={productId === item.id}
                        onClick={() => setProductId(item.id)}
                      >
                        <span className="eyebrow block text-[9px] opacity-60">
                          {item.group}
                        </span>
                        <span className="mt-0.5 block font-display text-xl leading-tight">
                          {item.name}
                        </span>
                      </OptionButton>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: FABRIC OPTIONS (6 FABRICS) */}
              {step === 1 && (
                <div className="space-y-3">
                  <p className="text-xs text-ivory/65">
                    Select a technical fabric construction. Texture and GSM update on the garment preview.
                  </p>
                  <div className="grid gap-2.5">
                    {Object.values(FABRICS).map((f) => {
                      const isRecommended = product.supportedFabrics.includes(
                        f.id
                      );
                      return (
                        <OptionButton
                          key={f.id}
                          active={fabricId === f.id}
                          onClick={() => setFabricId(f.id)}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-medium">{f.name}</span>
                            <span className="font-mono text-[10.5px] opacity-70">
                              {f.gsm}
                              {isRecommended ? " · Recommended" : ""}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] opacity-60">
                            {f.composition}
                          </p>
                          <p className="mt-1 text-xs opacity-75">{f.note}</p>
                        </OptionButton>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: COLOUR & PATTERN (5 ZONES + 5 PATTERNS) */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Primary garment colour — {findColorName(bodyColour)}
                    </p>
                    <ColourSwatchRow
                      list={PRIMARY_COLOURS}
                      value={bodyColour}
                      onChange={setBodyColour}
                      label="Primary garment colour"
                    />
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Secondary colour — {findColorName(secondaryColour)}
                    </p>
                    <ColourSwatchRow
                      list={PRIMARY_COLOURS}
                      value={secondaryColour}
                      onChange={setSecondaryColour}
                      label="Secondary colour"
                    />
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Sleeves — {findColorName(sleeveColour)}
                    </p>
                    <ColourSwatchRow
                      list={PRIMARY_COLOURS}
                      value={sleeveColour}
                      onChange={setSleeveColour}
                      label="Sleeve colour"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                        Collars & Waistband
                      </p>
                      <ColourSwatchRow
                        list={ACCENT_COLOURS}
                        value={collarColour}
                        onChange={setCollarColour}
                        label="Collar colour"
                      />
                    </div>
                    <div>
                      <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                        Side panels & Cuffs
                      </p>
                      <ColourSwatchRow
                        list={ACCENT_COLOURS}
                        value={sidePanelColour}
                        onChange={setSidePanelColour}
                        label="Side panels colour"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Pattern customization
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {PATTERNS.map((pat) => (
                        <OptionButton
                          key={pat.id}
                          active={patternId === pat.id}
                          onClick={() => setPatternId(pat.id)}
                          className="py-2 text-xs"
                        >
                          <span className="block font-medium">{pat.name}</span>
                          <span className="font-mono text-[9.5px] opacity-60">
                            {pat.method}
                          </span>
                        </OptionButton>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: LOGO, PRINTING & EMBROIDERY */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="eyebrow text-[10px] text-ivory/65">
                        Team or Company Logo
                      </p>
                      {uploadedLogoUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedLogoUrl(null);
                            setUploadedFileName("");
                          }}
                          className="font-mono text-[10px] uppercase text-[#a33a2c] underline"
                        >
                          Remove upload
                        </button>
                      )}
                    </div>
                    <label className="mb-3 flex cursor-pointer items-center justify-between border border-dashed border-silver/35 bg-noir/60 px-4 py-3 text-xs transition-colors hover:border-silver">
                      <span className="font-medium text-ivory">
                        {uploadedLogoUrl
                          ? `Uploaded: ${uploadedFileName}`
                          : "Upload team or company logo (PNG, SVG, JPG)"}
                      </span>
                      <span className="eyebrow bg-noir px-2.5 py-1 text-[9px] text-ivory">
                        Upload ↑
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="sr-only"
                      />
                    </label>
                    <div
                      aria-label="Choose a team crest or logo"
                      className="no-scrollbar -mx-1 flex w-full min-w-0 gap-2 overflow-x-auto overscroll-x-contain px-1 pb-2 touch-pan-x"
                    >
                      {CREST_PRESETS.map((c) => (
                        <OptionButton
                          key={c.id}
                          active={!uploadedLogoUrl && logoAsset === c.id}
                          onClick={() => {
                            setUploadedLogoUrl(null);
                            setLogoAsset(c.id);
                          }}
                          className="min-w-[132px] shrink-0 py-3 text-xs"
                        >
                          {c.name}
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Printing & Embroidery Method
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {DECORATION_METHODS.map((m) => (
                        <OptionButton
                          key={m.id}
                          active={decorationMethod === m.id}
                          onClick={() => setDecorationMethod(m.id)}
                          className="py-2 text-xs"
                        >
                          <span className="block font-medium">{m.name}</span>
                          <span className="mt-0.5 block text-[10px] opacity-65">
                            {m.note}
                          </span>
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  {(logoAsset !== "none" || uploadedLogoUrl) && (
                    <div className="space-y-3 border-y border-silver/15 py-4">
                      <p className="eyebrow text-[10px] text-ivory/65">
                        Logo Placement (Front chest · Back · Sleeves · Shorts — or drag on preview)
                      </p>
                      <p className="mb-2 text-[11px] leading-relaxed text-ivory/60">Tip: drag the logo, player name, number, initials or custom text directly on the garment preview to reposition it.</p>
                      <div className="flex flex-wrap gap-1.5">
                        {LOGO_PLACEMENTS.map((pl) => (
                          <button
                            key={pl.id}
                            type="button"
                            onClick={() => {
                              setAngle(pl.viewAngle);
                              setLogoPos({ x: pl.x, y: pl.y });
                            }}
                            className={cn(
                              "border px-2.5 py-1.5 text-xs transition-colors",
                              Math.abs(logoPos.x - pl.x) < 10 &&
                                Math.abs(logoPos.y - pl.y) < 10
                                ? "border-silver bg-noir text-ivory"
                                : "border-silver/20 text-ivory/75 hover:border-silver/60"
                            )}
                          >
                            {pl.name}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div>
                          <label
                            htmlFor="logo-scale"
                            className="eyebrow flex justify-between text-[9.5px] text-ivory/60"
                          >
                            <span>Scale</span>
                            <span>{Math.round(logoScale * 100)}%</span>
                          </label>
                          <input
                            id="logo-scale"
                            type="range"
                            min="0.6"
                            max="1.7"
                            step="0.05"
                            value={logoScale}
                            onChange={(e) =>
                              setLogoScale(Number(e.target.value))
                            }
                            className="mt-1.5 w-full accent-ink"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="logo-rot"
                            className="eyebrow flex justify-between text-[9.5px] text-ivory/60"
                          >
                            <span>Rotation</span>
                            <span>{logoRotation}°</span>
                          </label>
                          <input
                            id="logo-rot"
                            type="range"
                            min="-45"
                            max="45"
                            step="5"
                            value={logoRotation}
                            onChange={(e) =>
                              setLogoRotation(Number(e.target.value))
                            }
                            className="mt-1.5 w-full accent-ink"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: PERSONALISE (PLAYER NAME, NUMBER, TEXT, TYPOGRAPHY, PLACEMENT) */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cust-name"
                        className="eyebrow block text-[10px] text-ivory/65"
                      >
                        Player Name (Back)
                      </label>
                      <input
                        id="cust-name"
                        type="text"
                        maxLength={14}
                        value={playerName}
                        onChange={(e) => {
                          setPlayerName(e.target.value);
                          setAngle(180);
                        }}
                        placeholder="MERIDIAN"
                        className="field py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cust-num"
                        className="eyebrow block text-[10px] text-ivory/65"
                      >
                        Player Number
                      </label>
                      <input
                        id="cust-num"
                        type="text"
                        maxLength={3}
                        value={squadNumber}
                        onChange={(e) => setSquadNumber(e.target.value)}
                        placeholder="10"
                        className="field py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cust-initials"
                        className="eyebrow block text-[10px] text-ivory/65"
                      >
                        Initials (Chest / Thigh)
                      </label>
                      <input
                        id="cust-initials"
                        type="text"
                        maxLength={4}
                        value={initials}
                        onChange={(e) => {
                          setInitials(e.target.value);
                          setAngle(0);
                        }}
                        placeholder="MAW"
                        className="field py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cust-phrase"
                        className="eyebrow block text-[10px] text-ivory/65"
                      >
                        Custom Chest Text
                      </label>
                      <input
                        id="cust-phrase"
                        type="text"
                        maxLength={22}
                        value={customPhrase}
                        onChange={(e) => {
                          setCustomPhrase(e.target.value);
                          setAngle(0);
                        }}
                        placeholder="Team / Sponsor Wordmark"
                        className="field py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Number Placement (Front chest · Back · Shorts)
                    </p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {NUMBER_PLACEMENTS.map((np) => (
                        <OptionButton
                          key={np.id}
                          active={numberPlacement === np.id}
                          onClick={() => {
                            setNumberPlacement(np.id);
                            if (np.id === "back") setAngle(180);
                            if (np.id === "front" || np.id === "shorts")
                              setAngle(0);
                          }}
                          className="px-2 py-2 text-center text-xs"
                        >
                          {np.name}
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Typography Style
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {TYPOGRAPHY_STYLES.map((t) => (
                        <OptionButton
                          key={t.id}
                          active={fontId === t.id}
                          onClick={() => setFontId(t.id)}
                          className="py-2 text-xs"
                        >
                          {t.name}
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                      Text & Numeral Colour
                    </p>
                    <ColourSwatchRow
                      list={ACCENT_COLOURS}
                      value={textColour}
                      onChange={setTextColour}
                      label="Personalisation text colour"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: SIZE, FIT & TRIMS */}
              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <p className="eyebrow mb-2.5 text-[10px] text-ivory/65">
                      Fit Options
                    </p>
                    <div className="grid gap-2.5">
                      {FITS.map((f) => (
                        <OptionButton
                          key={f.id}
                          active={fitId === f.id}
                          onClick={() => setFitId(f.id)}
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="font-medium">{f.name}</span>
                            <span className="font-mono text-[10px] opacity-65">
                              {f.sub}
                            </span>
                          </div>
                          <p className="mt-1 text-xs opacity-70">{f.desc}</p>
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2.5 flex items-baseline justify-between">
                      <p className="eyebrow text-[10px] text-ivory/65">
                        Size Range (XS – XXL)
                      </p>
                      <span className="font-mono text-xs text-ivory/70">
                        {product.measurements[size]?.primary} ·{" "}
                        {product.measurements[size]?.secondary}
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                      {SIZES.map((s) => (
                        <OptionButton
                          key={s}
                          active={size === s}
                          onClick={() => setSize(s)}
                          className="px-2 py-2.5 text-center font-mono text-xs"
                        >
                          {s}
                        </OptionButton>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                        Neck Label
                      </p>
                      <div className="grid gap-2">
                        {NECK_LABELS.map((nl) => (
                          <OptionButton
                            key={nl}
                            active={neckLabel === nl}
                            onClick={() => setNeckLabel(nl)}
                            className="py-2 text-xs"
                          >
                            {nl}
                          </OptionButton>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="eyebrow mb-2 text-[10px] text-ivory/65">
                        Finishing Extras
                      </p>
                      <div className="grid gap-2">
                        {FINISHING_EXTRAS.map((ex) => (
                          <OptionButton
                            key={ex}
                            active={extras.includes(ex)}
                            onClick={() => toggleExtra(ex)}
                            className="py-2 text-xs"
                          >
                            {extras.includes(ex) ? "✓ " : "+ "}
                            {ex}
                          </OptionButton>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-silver/15 pt-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="eyebrow px-2 py-2 text-[10px] disabled:opacity-30"
              >
                ← Previous Step
              </button>
              <button
                type="button"
                onClick={() =>
                  setStep((s) => Math.min(STUDIO_STEPS.length - 1, s + 1))
                }
                disabled={step === STUDIO_STEPS.length - 1}
                className="eyebrow px-2 py-2 text-[10px] disabled:opacity-30"
              >
                Next Step →
              </button>
            </div>

            <dl className="mt-5 divide-y divide-silver/15 border-y border-silver/15 text-sm">
              {summaryRows.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[96px_1fr] gap-3 py-2"
                >
                  <dt className="eyebrow text-[9.5px] text-cobalt">{k}</dt>
                  <dd className="text-xs leading-relaxed text-ivory/85">{v}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={handleSendToQuote}
              className="group mt-6 flex w-full items-center justify-between bg-noir px-6 py-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-navy"
            >
              <span>Request a quote for this design</span>
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
