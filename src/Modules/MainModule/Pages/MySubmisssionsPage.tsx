import { useGetMyAnswersQuery, useGetMyQuestionsQuery } from "../../UserApi";
import type {QuestionType } from "../../../config/Types/QAThreadTypes";
import Question from "../Components/Question";
import styles from '../Styles/QuestionsComponent.module.css';
import PostQuestionComponent from "../Components/PostQuestionComponent";
import { ApprovalStatus } from "../../../config/Enums";


const QuestionsComponent = () => {
    const { data :MyQuestions, error, isLoading } = useGetMyQuestionsQuery();
    const { data :MyAnsweredQuestions } = useGetMyAnswersQuery();

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading questions</div>;
    
    const questions = MyQuestions?.data || [];
    

    const UnApprovedQuestions = questions.filter((question: QuestionType) => question.approvalStatus !== ApprovalStatus.Approved);
    const UnApprovedQuestionsList =UnApprovedQuestions || [];

    const ApprovedQuestions = questions.filter((question: QuestionType) => question.approvalStatus === ApprovalStatus.Approved);
    const ApprovedQuestionsList =ApprovedQuestions || [];

    const answeredQuestions = MyAnsweredQuestions?.data || [];
    const rejectedQuestions: QuestionType[] = [];
    const pendingQuestions: QuestionType[] = [];

    UnApprovedQuestionsList.forEach((question :QuestionType) => {
        if (question.approvalStatus === ApprovalStatus.Rejected) {
            rejectedQuestions.push(question);
        } else if (question.approvalStatus === ApprovalStatus.Pending) {
            pendingQuestions.push(question);
        }
    });

    return (
        <>
        <div className={styles.container}>
            <PostQuestionComponent />
            <h2>My Questions</h2>
            {ApprovedQuestionsList.length > 0 ? (
                ApprovedQuestionsList.map((question: QuestionType) => (
                    <Question key={question.id} question={question} isLoggedIn={true} showCommentsProp={true} />
                ))
            ) : (
                <p>No questions found</p>
            )}

        </div>
        <div className={styles.container}>
            <h2>My Answers</h2>
            {answeredQuestions.length > 0 ? (
                answeredQuestions.map((question: QuestionType) => (
                    <Question key={question.id} question={question} isLoggedIn={true} showCommentsProp={true} />
                ))
            ) : (
                <p>No Answers found</p>
            )}

        </div>

        <div>
            <h2>Pending Question</h2>
            {pendingQuestions.length > 0 ? (
                pendingQuestions.map((question: QuestionType) => (
                    <Question key={question.id} question={question} isLoggedIn={true} showCommentsProp={true} />
                ))
            ) : (
                <p>No questions found</p>
            )}
        </div>

        <div>
            <h2>Rejected Questions</h2>
            {rejectedQuestions.length > 0 ? (
                rejectedQuestions.map((question: QuestionType) => (
                    <Question key={question.id} question={question} isLoggedIn={true} showCommentsProp={true} />
                ))
            ) : (
                <p>No questions found</p>
            )}

        </div>
        </>
    );
};

export default QuestionsComponent;