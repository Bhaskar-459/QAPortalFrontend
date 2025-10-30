import type { ApprovalStatus } from "../Enums";

export type AnswerType = {
    id: string;
    response: string;
    answeredBy: {id:number, username: string };
    createdAt: string;
    isModified?: boolean;
    upvotes: number;
    downvotes: number;
    votes?: { userId: number; isUpvote: boolean }[];
    replies?: AnswerType[];
}
export type QuestionType = {
    id: string;
    question: string;
    askedBy: { id : number , username: string };
    createdAt: string;
    isModified?: boolean;
    isEnded?: boolean;
    answers: AnswerType[];
    approvalStatus: ApprovalStatus;
}