import { useState } from "react";
import { useGetPendingApprovalForQuestionQuery , usePostApproveQuestionMutation } from "../../AdminApi";
import { ApprovalStatus } from "../../../config/Enums";
import styles from '../Styles/PendingQuestionApprovals.module.css'

const PendingQuestionApprovals = () => {
    const { data: questionApprovals } = useGetPendingApprovalForQuestionQuery();
    const [selectedAction, setSelectedAction] = useState<{ id: number; action: ApprovalStatus } | null>(null);
    const [comment, setComment] = useState("");
    const [postApproveQuestion] = usePostApproveQuestionMutation();

    const handleActionClick = (id: number, action: ApprovalStatus) => {
        setSelectedAction({ id, action });
        setComment("");
    };

    const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setComment(e.target.value);
    };

    const handleSubmit = () => {
        if (selectedAction) {
            postApproveQuestion({ 
                questionId: selectedAction.id, 
                Status: selectedAction.action, 
                reason: comment 
            }).unwrap().then(() => {
                alert("Action submitted successfully.")
            }).catch(() => {
                alert("Error occurred while submitting the action.")
            });
        }
        setSelectedAction(null);
        setComment("");
    };

    const getStatusClass = (status: ApprovalStatus) => {
        switch (status) {
            case ApprovalStatus.Pending:
                return styles.statusPending;
            case ApprovalStatus.Approved:
                return styles.statusApproved;
            case ApprovalStatus.Rejected:
                return styles.statusRejected;
            default:
                return "";
        }
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.header}>Pending Question Approvals</h2>
            {questionApprovals ? (
                questionApprovals.data.length > 0 ? (
                    <table className={styles.table}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Question ID</th>
                                <th className={styles.tableHeader}>Question</th>
                                <th className={styles.tableHeader}>Asked By</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={styles.tableHeader}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {questionApprovals.data.map((approval: any) => (
                                <tr key={approval.id} className={styles.tableRow}>
                                    <td className={styles.tableCell}>{approval.id}</td>
                                    <td className={styles.questionCell}>{approval.question}</td>
                                    <td className={styles.tableCell}>{approval.askedBy.username}</td>
                                    <td className={`${styles.statusCell} ${getStatusClass(approval.approvalStatus)}`}>
                                        {approval.approvalStatus}
                                    </td>
                                    <td className={styles.actionsCell}>
                                        <div className={styles.actionsButtons}>
                                            <button 
                                                className={`${styles.actionButton} ${styles.approveButton}`}
                                                onClick={() => handleActionClick(approval.id, ApprovalStatus.Approved)}
                                            >
                                                Approve
                                            </button>
                                            <button 
                                                className={`${styles.actionButton} ${styles.rejectButton}`}
                                                onClick={() => handleActionClick(approval.id, ApprovalStatus.Rejected)}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                        {selectedAction && selectedAction.id === approval.id && (
                                            <div className={styles.commentSection}>
                                                <input
                                                    type="text"
                                                    placeholder="Add comments (optional)"
                                                    value={comment}
                                                    onChange={handleCommentChange}
                                                    className={styles.commentInput}
                                                />
                                                <button 
                                                    className={styles.submitButton}
                                                    onClick={handleSubmit}
                                                >
                                                    Submit {selectedAction.action === ApprovalStatus.Approved ? 'Approval' : 'Rejection'}
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className={styles.noPendingMessage}>
                        No pending question approvals.
                    </div>
                )
            ) : (
                <div className={styles.loading}>
                    Loading...
                </div>
            )}
        </div>
    );
};

export default PendingQuestionApprovals;