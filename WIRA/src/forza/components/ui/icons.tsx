// @ts-nocheck

export const iconProps = (u) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
  ...u,
});

export const ArrowRightIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

export const ChevronDownIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const MenuIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const EyeIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const LayersIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M12 3l9 5-9 5-9-5 9-5z" />
    <path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" opacity=".6" />
  </svg>
);

export const RulerIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M3 16L16 3l5 5L8 21l-5-5z" />
    <path d="M7 12l2.5 2.5M10 9l2 2M13 6l2.5 2.5" />
  </svg>
);

export const RepeatIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M17 2l4 4-4 4" />
    <path d="M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4" />
    <path d="M21 13v2a3 3 0 01-3 3H3" />
  </svg>
);

export const SparkleIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.7 2 2 .7-2 .7L19 21.4l-.7-2-2-.7 2-.7.7-2z" />
  </svg>
);

export const PackageIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M12 3l8.5 4.5v9L12 21l-8.5-4.5v-9L12 3z" />
    <path d="M3.5 7.5L12 12l8.5-4.5M12 12v9" />
  </svg>
);

export const PlusIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M5 12h14" />
  </svg>
);

export const UploadIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </svg>
);

export const CopyIcon = (u) => (
  <svg {...iconProps(u)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 012-2h9" />
  </svg>
);

export const ResetIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M4 12a8 8 0 108-8 8 8 0 00-6 2.7L4 9" />
    <path d="M4 4v5h5" />
  </svg>
);

export const ShirtIcon = (u) => (
  <svg {...iconProps(u)}>
    <path d="M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 01-8 0z" />
  </svg>
);

export const qualityIcons = {
  eye: EyeIcon,
  layers: LayersIcon,
  ruler: RulerIcon,
  repeat: RepeatIcon,
  sparkle: SparkleIcon,
  package: PackageIcon,
};

export function QualityIcon({ name, ...f }) {
  const DynD = qualityIcons[name];
  return <DynD {...f} />;
}
