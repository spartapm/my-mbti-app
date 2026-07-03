export type EIAxis = "E" | "I";
export type SNAxis = "S" | "N";
export type TFAxis = "T" | "F";
export type JPAxis = "J" | "P";

export type MbtiLetter = EIAxis | SNAxis | TFAxis | JPAxis;

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export type Dimension = "EI" | "SN" | "TF" | "JP";

export interface QuestionOption {
  text: string;
  value: MbtiLetter;
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuestionOption, QuestionOption];
}

export interface Persona {
  type: MbtiType;
  title: string;
  tagline: string;
  emoji: string;
  traits: [string, string, string];
  bestMatch: {
    type: MbtiType;
    title: string;
    reason: string;
  };
  worstMatch: {
    type: MbtiType;
    title: string;
    reason: string;
  };
}

export interface SubmittedAnswer {
  questionId: number;
  dimension: Dimension;
  value: MbtiLetter;
}
