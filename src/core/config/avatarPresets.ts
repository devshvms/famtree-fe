export interface AgeGroup {
  id: string;
  label: string;
  minAge: number;
  maxAge: number;
}

export const AGE_GROUPS: AgeGroup[] = [
  { id: "infant", label: "Infant (0–3)", minAge: 0, maxAge: 3 },
  { id: "preteen", label: "Preteen (4–11)", minAge: 4, maxAge: 11 },
  { id: "teen", label: "Teen (12–17)", minAge: 12, maxAge: 17 },
  { id: "adult18", label: "Adult (18–29)", minAge: 18, maxAge: 29 },
  { id: "youth30", label: "Youth (30–39)", minAge: 30, maxAge: 39 },
  { id: "mid40", label: "Mid (40–59)", minAge: 40, maxAge: 59 },
  { id: "old60", label: "Old (60–79)", minAge: 60, maxAge: 79 },
  { id: "veryold80", label: "Very Old (80+)", minAge: 80, maxAge: 150 },
];

export const EMOJI_COLORS = {
  skin: {
    light: "#FFCC99",
    medium: "#E0AC69",
    tan: "#C68642",
    brown: "#8D5524",
    dark: "#6B4423",
  },
  eye: "#1F1F1F",
  mouth: "#C23A2B",
  hair: {
    black: "#3B2F2F",
    brown: "#A57939",
    blonde: "#F9D65C",
    red: "#C06C4D",
    gray: "#B0B0B0",
    white: "#F2F2F2",
  },
  clothes: {
    blue: "#55ACEE",
    red: "#DD2E44",
    green: "#78B159",
    purple: "#AA8ED6",
    orange: "#F4900C",
    gray: "#CCD6DD",
    black: "#292F33",
    beige: "#E6D0B1",
    pink: "#F4ABBA",
    teal: "#5DADEC",
  },
  shoes: "#292F33",
};

const AGE_TARGET_HEIGHT: Record<string, number> = {
  infant: 0.72,
  preteen: 0.95,
  teen: 1.15,
  adult18: 1.22,
  youth30: 1.22,
  mid40: 1.20,
  old60: 1.17,
  veryold80: 1.12,
};

interface AgeRawProportions {
  headR: number;
  neckH: number;
  torsoH: number;
  legH: number;
  armL: number;
  hunch: number;
  belly: number;
  hairColor: keyof typeof EMOJI_COLORS.hair;
  outfit: [keyof typeof EMOJI_COLORS.clothes, keyof typeof EMOJI_COLORS.clothes];
}

const AGE_RAW: Record<string, AgeRawProportions> = {
  infant: {
    headR: 0.28,
    neckH: 0.03,
    torsoH: 0.22,
    legH: 0.15,
    armL: 0.18,
    hunch: 0.0,
    belly: 0.03,
    hairColor: "brown",
    outfit: ["green", "gray"],
  },
  preteen: {
    headR: 0.25,
    neckH: 0.05,
    torsoH: 0.28,
    legH: 0.26,
    armL: 0.25,
    hunch: 0.0,
    belly: 0.0,
    hairColor: "brown",
    outfit: ["blue", "orange"],
  },
  teen: {
    headR: 0.24,
    neckH: 0.06,
    torsoH: 0.34,
    legH: 0.36,
    armL: 0.33,
    hunch: 0.0,
    belly: 0.0,
    hairColor: "black",
    outfit: ["purple", "pink"],
  },
  adult18: {
    headR: 0.23,
    neckH: 0.06,
    torsoH: 0.36,
    legH: 0.40,
    armL: 0.34,
    hunch: 0.02,
    belly: 0.01,
    hairColor: "brown",
    outfit: ["red", "blue"],
  },
  youth30: {
    headR: 0.23,
    neckH: 0.06,
    torsoH: 0.36,
    legH: 0.40,
    armL: 0.34,
    hunch: 0.03,
    belly: 0.02,
    hairColor: "brown",
    outfit: ["teal", "black"],
  },
  mid40: {
    headR: 0.23,
    neckH: 0.06,
    torsoH: 0.37,
    legH: 0.38,
    armL: 0.33,
    hunch: 0.05,
    belly: 0.05,
    hairColor: "black",
    outfit: ["blue", "gray"],
  },
  old60: {
    headR: 0.23,
    neckH: 0.06,
    torsoH: 0.35,
    legH: 0.36,
    armL: 0.32,
    hunch: 0.12,
    belly: 0.03,
    hairColor: "gray",
    outfit: ["purple", "gray"],
  },
  veryold80: {
    headR: 0.23,
    neckH: 0.06,
    torsoH: 0.33,
    legH: 0.33,
    armL: 0.30,
    hunch: 0.18,
    belly: 0.01,
    hairColor: "white",
    outfit: ["beige", "gray"],
  },
};

export type HairStyle = "none" | "tiny" | "short" | "long";

function hairStyleFor(ageId: string, gender: "MALE" | "FEMALE" | "OTHER"): HairStyle {
  if (ageId === "infant") return "tiny";
  if (ageId === "veryold80") return "short";
  return gender === "FEMALE" ? "long" : "short";
}

export interface AvatarDimensions {
  headR: number;
  neckH: number;
  torsoH: number;
  torsoW: number;
  torsoD: number;
  shoulderW: number;
  hipW: number;
  legH: number;
  legR: number;
  armL: number;
  armR: number;
  handR: number;
  footW: number;
  footH: number;
  footL: number;
  hunch: number;
  belly: number;
  height: number;
  hairStyle: HairStyle;
}

export interface AvatarColors {
  skin: string;
  eye: string;
  mouth: string;
  hair: string;
  shirt: string;
  pants: string;
  shoes: string;
}

export interface AvatarSpec {
  id: string;
  ageGroup: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  label: string;
  dims: AvatarDimensions;
  colors: AvatarColors;
}

export function getAgeGroupId(age: number): string {
  for (const group of AGE_GROUPS) {
    if (age >= group.minAge && age <= group.maxAge) {
      return group.id;
    }
  }
  return "adult18";
}

export function getAvatarSpec(
  ageGroup: string,
  gender: "MALE" | "FEMALE" | "OTHER",
  skinTone?: string,
  hairColor?: string
): AvatarSpec {
  const base = AGE_RAW[ageGroup];
  if (!base) throw new Error(`Unknown ageGroup: ${ageGroup}`);

  const targetH = AGE_TARGET_HEIGHT[ageGroup];

  const rawH = base.legH + base.torsoH + base.neckH + base.headR * 2;
  const s = targetH / rawH;

  const headR = base.headR * s;
  const neckH = base.neckH * s;
  const torsoH = base.torsoH * s;
  const legH = base.legH * s;
  const armL = base.armL * s;

  const gShoulders = gender === "MALE" ? 1.08 : 0.98;
  const gHips = gender === "MALE" ? 0.96 : 1.08;

  const soften =
    ageGroup === "infant" ? 0.3 : ageGroup === "preteen" ? 0.55 : 1.0;

  const shoulders = 1 + (gShoulders - 1) * soften;
  const hips = 1 + (gHips - 1) * soften;

  const torsoW = torsoH * 0.72 * shoulders;
  const torsoD = torsoH * 0.48;

  const hipW = torsoW * 0.95 * hips;
  const shoulderW = torsoW * 1.02;

  const armR = headR * (ageGroup === "infant" ? 0.16 : 0.13);
  const legR = headR * (ageGroup === "infant" ? 0.18 : 0.14);

  const handR = headR * 0.12;
  const footW = headR * 0.26;
  const footH = headR * 0.16;
  const footL = headR * 0.42;

  const height = legH + torsoH + neckH + headR * 2;

  const shirtKey = base.outfit[0];
  const pantsKey = base.outfit[1];

  const skinColors = Object.values(EMOJI_COLORS.skin);
  const defaultSkin = skinColors[Math.floor(Math.random() * skinColors.length)];

  return {
    id: `${ageGroup}-${gender}`,
    ageGroup,
    gender,
    label: AGE_GROUPS.find((a) => a.id === ageGroup)?.label ?? ageGroup,
    dims: {
      headR,
      neckH,
      torsoH,
      torsoW,
      torsoD,
      shoulderW,
      hipW,
      legH,
      legR,
      armL,
      armR,
      handR,
      footW,
      footH,
      footL,
      hunch: base.hunch,
      belly: base.belly * s,
      height,
      hairStyle: hairStyleFor(ageGroup, gender),
    },
    colors: {
      skin: skinTone || defaultSkin,
      eye: EMOJI_COLORS.eye,
      mouth: EMOJI_COLORS.mouth,
      hair: hairColor || EMOJI_COLORS.hair[base.hairColor],
      shirt: EMOJI_COLORS.clothes[shirtKey],
      pants: EMOJI_COLORS.clothes[pantsKey],
      shoes: EMOJI_COLORS.shoes,
    },
  };
}
