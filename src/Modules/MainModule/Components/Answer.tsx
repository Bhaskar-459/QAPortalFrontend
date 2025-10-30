import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useState } from "react";
import type { AnswerType } from "../../../config/Types/QAThreadTypes";
import styles from "../Styles/Answer.module.css";
import EditAnswerComponent from "./EditAnswerComponent";
import {
    useDeleteAnswerMutation,
    usePostUpDownVoteAnswerMutation,
    usePostAnswerMutation,
} from "../../ThreadApi";

const ReplyComponent = ({
    questionId,
    ParentAnswerId,
}: {
    questionId: number;
    ParentAnswerId: number;
}) => {
    const [reply, setReply] = useState("");
    const [postReply, { isLoading }] = usePostAnswerMutation();

    return (
        <div className={styles.replyContainer}>
            <input
                type="text"
                placeholder="Write your reply here..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
            />
            <button
                className={styles.replyButton}
                onClick={() => {
                    postReply({
                        questionId,
                        ParentAnswerId: ParentAnswerId,
                        answer: reply,
                    })
                        .unwrap()
                        .then(() => {
                            setReply("");
                            alert("Reply posted.");
                        })
                        .catch((err) => {
                            console.error("Failed to post reply:", err);
                            window.location.reload();
                            // alert("Failed to post reply. Please try again.");
                        });
                }}
                disabled={isLoading}
            >
                {isLoading ? "Posting..." : "Post Reply"}
            </button>
        </div>
    );
};

const RepliesComponent = ({ reply }: { reply: AnswerType }) => {
    const params = useParams();
    const QuestionId = params.id;
    const id = QuestionId ? parseInt(QuestionId) : 0;
    const userState = useSelector((state: any) => state.UserId);
    const [showEditComp, setShowEditComp] = useState(false);
    const [showReplyComp, setShowReplyComp] = useState(false);

    const [deleteAnswer, { isLoading: deleteLoading }] = useDeleteAnswerMutation();
    const [postUpDownVoteAnswer, { isLoading: voteLoading }] = usePostUpDownVoteAnswerMutation();

    const handleDeleteReply = (id: number) => {
        if (
            window.confirm(
                "Are you sure you want to delete this reply? This action cannot be undone."
            )
        ) {
            deleteAnswer(id)
                .unwrap()
                .then(() => {
                    alert("Reply deleted successfully.");
                })
                .catch((error) => {
                    console.error("Failed to delete reply:", error);
                    // alert("Failed to delete reply. Please try again.");
                });
        }
    };

    const handleUpDownVote = (answerId: number, isUpvote: boolean) => {
        postUpDownVoteAnswer({ answerId, isUpvote })
            .unwrap()
            .then(() => {
                alert("Vote recorded successfully.");
            })
            .catch((error) => {
                console.error("Failed to record vote:", error);
                alert("Failed to record vote. Please try again.");
            });
    };

    return (
        <div className={styles.reply}>
            <p>{reply.response}</p>
            
            {/* Action Buttons - Only show for reply owner */}
            {userState?.UserId === reply.answeredBy?.id && (
                <div className={styles.actions}>
                    <button
                        className={styles.editButton}
                        onClick={() => setShowEditComp(true)}
                    >
                        ✏️ Edit
                    </button>
                    <button
                        className={styles.deleteButton}
                        onClick={() => handleDeleteReply(Number(reply.id))}
                        disabled={deleteLoading}
                    >
                        🗑️ {deleteLoading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            )}

            {showEditComp && (
                <EditAnswerComponent
                    Answer={reply.response}
                    AnswerId={Number(reply.id)}
                    setShowEditComp={setShowEditComp}
                />
            )}

            {/* Meta Information */}
            <div className={styles.meta}>
                <span>👤 {reply.answeredBy?.username ?? "Unknown"}</span>
                <span>•</span>
                <span>
                    {new Date(reply.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </span>
                {reply.isModified && (
                    <>
                        <span>•</span>
                        <span className={styles.modified}>✎ Modified</span>
                    </>
                )}
            </div>

            {/* Vote Counts and Actions */}
            <div className={styles.votes}>
                <span>👍 {reply.upvotes} upvotes</span>
                <span>👎 {reply.downvotes} downvotes</span>
                
                {/* Vote Buttons */}
                {reply.answeredBy?.id !== userState?.UserId && (
                    <div className={styles.voteButtons}>
                        <button
                            className={`${styles.upvoteButton} ${
                                reply.votes?.some((v) => v.userId === userState?.UserId && v.isUpvote)
                                    ? styles.activeUpVote
                                    : ""
                            }`}
                            onClick={() => handleUpDownVote(Number(reply.id), true)}
                            disabled={voteLoading}
                        >
                            👍 Upvote
                        </button>
                        <button
                            className={`${styles.downvoteButton} ${
                                reply.votes?.some((v) => v.userId === userState?.UserId && !v.isUpvote)
                                    ? styles.activeDownVote
                                    : ""
                            }`}
                            onClick={() => handleUpDownVote(Number(reply.id), false)}
                            disabled={voteLoading}
                        >
                            👎 Downvote
                        </button>
                    </div>
                )}

                {/* Reply to Reply Button */}
                <button
                    className={styles.replyButton}
                    onClick={() => setShowReplyComp(!showReplyComp)}
                >
                    💬 {showReplyComp ? "Cancel Reply" : "Reply"}
                </button>
                {showReplyComp && (
                    <ReplyComponent questionId={id} ParentAnswerId={Number(reply.id)} />
                )}
            </div>

            <div className={styles.nestedReplies}>
                {reply.replies && reply.replies.length > 0 && (
                    <div className={styles.nestedRepliesContainer}>
                        {reply.replies.map((nestedReply: AnswerType) => (
                            <RepliesComponent key={nestedReply.id} reply={nestedReply} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const Answer = ({ answer }: { answer: AnswerType }) => {
    const params = useParams();
    const QuestionId = params.id;
    const id = QuestionId ? parseInt(QuestionId) : 0;
    const userState = useSelector((state: any) => state.UserId);
    const [showEditComp, setShowEditComp] = useState(false);
    const [showReplyComp, setShowReplyComp] = useState(false);

    const [deleteAnswer, { isLoading: deleteLoading }] = useDeleteAnswerMutation();
    const [postUpDownVoteAnswer, { isLoading: voteLoading }] = usePostUpDownVoteAnswerMutation();

    const handleDeleteAnswer = (id: number) => {
        if (
            window.confirm(
                "Are you sure you want to delete this answer? This action cannot be undone."
            )
        ) {
            deleteAnswer(id)
                .unwrap()
                .then(() => {
                    alert("Answer deleted successfully.");
                })
                .catch((error) => {
                    console.error("Failed to delete answer:", error);
                    alert("Failed to delete answer. Please try again.");
                });
        }
    };

    const handleUpDownVote = (answerId: number, isUpvote: boolean) => {
        postUpDownVoteAnswer({ answerId, isUpvote })
            .unwrap()
            .then(() => {
                // Vote recorded successfully
            })
            .catch((error) => {
                console.error("Failed to record vote:", error);
                alert("Failed to record vote. Please try again.");
            });
    };

    return (
        <div className={styles.answer}>
            <p>{answer.response}</p>
            
            {/* Action Buttons - Only show for answer owner */}
            {userState?.UserId === answer.answeredBy?.id && (
                <div className={styles.actions}>
                    <button
                        className={styles.editButton}
                        onClick={() => setShowEditComp(true)}
                    >
                        ✏️ Edit
                    </button>
                    <button
                        className={styles.deleteButton}
                        onClick={() => handleDeleteAnswer(Number(answer.id))}
                        disabled={deleteLoading}
                    >
                        🗑️ {deleteLoading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            )}

            {showEditComp && (
                <EditAnswerComponent
                    Answer={answer.response}
                    AnswerId={Number(answer.id)}
                    setShowEditComp={setShowEditComp}
                />
            )}

            {/* Meta Information */}
            <div className={styles.meta}>
                <span>👤 {answer.answeredBy?.username ?? "Unknown"}</span>
                <span>•</span>
                <span>
                    {new Date(answer.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </span>
                {answer.isModified && (
                    <>
                        <span>•</span>
                        <span className={styles.modified}>✎ Modified</span>
                    </>
                )}
            </div>

            {/* Vote Counts */}
            <div className={styles.votes}>
                <span>👍 {answer.upvotes} upvotes</span>
                <span>👎 {answer.downvotes} downvotes</span>
                
                {/* Vote Buttons */}
                {answer.answeredBy?.id !== userState?.UserId && (
                    <div className={styles.voteButtons}>
                        <button
                            className={`${styles.upvoteButton} ${
                                answer.votes?.some((v) => v.userId === userState?.UserId && v.isUpvote)
                                    ? styles.activeUpVote
                                    : ""
                            }`}
                            onClick={() => handleUpDownVote(Number(answer.id), true)}
                            disabled={voteLoading}
                        >
                            👍 Upvote
                        </button>
                        <button
                            className={`${styles.downvoteButton} ${
                                answer.votes?.some((v) => v.userId === userState?.UserId && !v.isUpvote)
                                    ? styles.activeDownVote
                                    : ""
                            }`}
                            onClick={() => handleUpDownVote(Number(answer.id), false)}
                            disabled={voteLoading}
                        >
                            👎 Downvote
                        </button>
                    </div>
                )}

                <button
                    className={styles.replyButton}
                    onClick={() => setShowReplyComp(!showReplyComp)}
                >
                    💬 {showReplyComp ? "Cancel Reply" : "Reply"}
                </button>
                {showReplyComp && (
                    <ReplyComponent questionId={id} ParentAnswerId={Number(answer.id)} />
                )}
            </div>

            {/* Render Replies */}
            <div className={styles.repliesSection}>
                {answer.replies && answer.replies.length > 0 && (
                    <h3 className={styles.repliesTitle}>Replies:</h3>
                )}
                {answer.replies?.map((reply: AnswerType) => (
                    <RepliesComponent key={reply.id} reply={reply} />
                ))}
            </div>
        </div>
    );
};

export default Answer;