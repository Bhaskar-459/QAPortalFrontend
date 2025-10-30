import { useSelector } from 'react-redux';
import type { QuestionType } from '../../../config/Types/QAThreadTypes';
import styles from '../Styles/Question.module.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import EditQuestionComponent from './EditQuestionComponent';
import { useEndThreadMutation , useDeleteQuestionMutation } from '../../ThreadApi';
import { ApprovalStatus, UserRole, WriteAccess } from '../../../config/Enums';
import ShowCommentsComponent from './ShowCommentsComponent';


const Question = ({ question, isLoggedIn , showCommentsProp }: { question: QuestionType, isLoggedIn: boolean , showCommentsProp: boolean }) => {

    const [showEditComp, setShowEditComp] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [endThread] = useEndThreadMutation();
    const [deleteQuestion] = useDeleteQuestionMutation();

    const navigate = useNavigate();
    const CurrentUserId = useSelector((state: any) => state.UserId);
    const CurrentUserRole = useSelector((state: any) => state.UserRole);
    const writeAccess = useSelector((state: any) => state.UserWriteAccess.WriteAccess);
    const HandleNavigation = (id: number) => {
        navigate(`/question/${id}`);
    };

    const HandleEndThread = (id: number) => {
        if (window.confirm("Are you sure you want to end this question? This action cannot be undone.")) {
            endThread(id).unwrap()
                .then(() => {
                    alert("Question ended successfully.");
                })
                .catch((error) => {
                    console.error("Failed to end question:", error);
                    alert("Failed to end question. Please try again.");
                });
        }
        
    }

    const HandleDeleteQuestion = (id: number) => {
        if (window.confirm("Are you sure you want to delete this question? This action cannot be undone.")) {
            deleteQuestion(id).unwrap()
                .then(() => {
                    alert("Question deleted successfully.");
                })
                .catch((error) => {
                    console.error("Failed to delete question:", error);
                    alert("Failed to delete question. Please try again.");
                });
        }
    }

    const QuestionStatus = question.approvalStatus === ApprovalStatus.Approved ? "Approved" : question.approvalStatus === ApprovalStatus.Rejected ? "Rejected" : "Pending";



    return (
        <div className={styles.question}>
            <h3>{question.question}</h3>
                <>
              {showCommentsProp && <p>Question Status :- {QuestionStatus}</p>}
               {showCommentsProp && <button onClick={() => setShowComments(!showComments)}>
                {showComments ? 'Hide Comments' : 'Show Comments'}
               </button>}

                {showComments &&
                    <div>
                        <ShowCommentsComponent questionId={Number(question.id)} />
                    </div>
                }   
               </>
            <br />
            {(question.askedBy.id === CurrentUserId.UserId || CurrentUserRole.UserRole === UserRole.Admin) && !question.isEnded &&  (
                <>
                    <button className={styles.Btn} onClick={() => { setShowEditComp(true); }}>
                        Edit Question
                    </button>
                    <button className={styles.Btn} onClick={() => { HandleEndThread(Number(question.id)); }}>
                        End Question
                    </button>
                    <button className={styles.Btn} onClick={() => { HandleDeleteQuestion(Number(question.id)); }}>
                        Delete Question
                    </button>
                    {showEditComp &&
                        <EditQuestionComponent Question={question.question} questionId={Number(question.id)} setShowEditComp={setShowEditComp} />}
                </>
            )}

            <div className={styles.meta}>
                <span>Asked by: {question.askedBy.username}</span>
                <span className={styles.separator}>•</span>
                <span>{new Date(question.createdAt).toLocaleDateString()}</span>

                {question.isModified && (
                    <>
                        <span className={styles.separator}>•</span>
                        <span className={`${styles.statusBadge} ${styles.modifiedBadge}`}>
                            Modified
                        </span>
                    </>
                )}

                {question.isEnded && (
                    <>
                        <span className={styles.separator}>•</span>
                        <span className={`${styles.statusBadge} ${styles.closedBadge}`}>
                            Closed
                        </span>
                    </>
                )}
            </div>

            <div className={styles.answersSection}>
                <div className={styles.answersHeader}>
                    <h4>Answers ({question.answers.length})</h4>

                    {!isLoggedIn ? (
                        <span className={styles.loginText}>Login to see answers</span>
                    ) : (
                        !question.isEnded && writeAccess === WriteAccess.ReadWrite ? (
                            question.answers.length > 0 ? (
                                <button
                                    onClick={() => HandleNavigation(Number(question.id))}
                                    className={styles.Btn}
                                >
                                    Show Answers
                                </button>
                            ) : (
                                <button
                                    onClick={() => HandleNavigation(Number(question.id))}
                                    className={styles.Btn}
                                >
                                    Start Answering
                                </button>
                            )
                        ) : (
                            <button
                                onClick={() => HandleNavigation(Number(question.id))}
                                className={styles.Btn}
                            >
                                Show Answers
                            </button>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default Question;