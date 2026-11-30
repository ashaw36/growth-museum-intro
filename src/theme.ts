import {interpolate, type InterpolateOptions} from "remotion";

export const DURATION = 1146;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SANS = '"Microsoft YaHei","PingFang SC","Noto Sans SC",sans-serif';
export const SERIF = '"Noto Serif SC","Source Han Serif SC","Songti SC","SimSun",serif';
export const HAND = '"KaiTi","STKaiti","Microsoft YaHei",cursive';

export const clamp: InterpolateOptions = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
};

export const span = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, clamp);

export const ink = "#241910";
export const cream = "#f7f1e6";
export const paper = "#f4efe4";
export const navy = "#173652";
export const navyDeep = "#10283c";
export const gold = "#d4b56a";
export const red = "#e24b3a";
