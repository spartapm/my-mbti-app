import type { MbtiLetter, MbtiType, SubmittedAnswer } from "@/types/mbti";

type ScoreMap = Record<MbtiLetter, number>;

const TIE_BREAK: Record<MbtiLetter, boolean> = {
  E: false,
  I: true,
  S: false,
  N: true,
  T: true,
  F: false,
  J: false,
  P: true,
};

export function createEmptyScores(): ScoreMap {
  return { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
}

export function calculateMbtiType(answers: SubmittedAnswer[]): MbtiType {
  const scores = createEmptyScores();
  for (const answer of answers) {
    scores[answer.value] += 1;
  }

  const pairs: [MbtiLetter, MbtiLetter][] = [
    ["E", "I"],
    ["S", "N"],
    ["T", "F"],
    ["J", "P"],
  ];

  const result = pairs
    .map(([left, right]) => {
      if (scores[left] > scores[right]) return left;
      if (scores[right] > scores[left]) return right;
      return TIE_BREAK[left] ? left : right;
    })
    .join("");

  return result as MbtiType;
}
