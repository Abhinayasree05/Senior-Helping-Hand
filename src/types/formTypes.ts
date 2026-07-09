export type AnswerStatus = "True" | "False" | "Partially Correct";

export interface HelpingHandFormData {
  seniorName: string;
  seniorNumber: string;
  question: string;
  answer: string;
  validAnswer: string;
  status: AnswerStatus;
}