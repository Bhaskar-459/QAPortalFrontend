import type { UserDetails } from "../../../config/Types/UserTypes"
import { usePostApproveUserMutation ,usePostApproveAdminMutation , usePostApprovePostMutation } from "../../AdminApi";
import { ApprovalType } from '../../../config/Enums'
import styles from '../Styles/ApprovalComponent.module.css'

interface ApprovalProps {
    approval: UserDetails;
    type: number;
}

const ApprovalComponent = ( {approval , type} : ApprovalProps ) => {
    const [postApproveUser, { isLoading: userLoading }] = usePostApproveUserMutation();
    const [postApproveAdmin, { isLoading: adminLoading }] = usePostApproveAdminMutation();
    const [postApprovePost, { isLoading: postLoading }] = usePostApprovePostMutation();

    const isLoading = userLoading || adminLoading || postLoading;

    const handleApprove = async (id: number, type: number) => {
        try {
            if (type === ApprovalType.User) {
                await postApproveUser({ userId: id, isApproved: true }).unwrap();
            } else if (type === ApprovalType.Admin) {
                await postApproveAdmin({ userId: id, isApproved: true }).unwrap();
            } else {
                await postApprovePost({ userId: id, isApproved: true }).unwrap();
            }
            alert("Approved successfully");
        } catch (error) {
            alert("Error occurred while approving");
        }
    };

    const handleReject = async (id: number, type: number) => {
        try {
            if (type === ApprovalType.User) {
                await postApproveUser({ userId: id, isApproved: false }).unwrap();
            } else if (type === ApprovalType.Admin) {
                await postApproveAdmin({ userId: id, isApproved: false }).unwrap();
            } else {
                await postApprovePost({ userId: id, isApproved: false }).unwrap();
            }
            alert("Rejected successfully");
        } catch (error) {
            alert("Error occurred while rejecting");
        }
    };

    const getTypeBadgeClass = () => {
        switch (type) {
            case ApprovalType.User:
                return `${styles.typeBadge} ${styles.typeUser}`;
            case ApprovalType.Admin:
                return `${styles.typeBadge} ${styles.typeAdmin}`;
            case ApprovalType.Post:
                return `${styles.typeBadge} ${styles.typePost}`;
            default:
                return styles.typeBadge;
        }
    };

    const getTypeText = () => {
        switch (type) {
            case ApprovalType.User:
                return "User Registration";
            case ApprovalType.Admin:
                return "Admin Access";
            case ApprovalType.Post:
                return "Post Access";
            default:
                return "Approval";
        }
    };

    return (
        <div className={`${styles.card} ${isLoading ? styles.loading : ''}`}>
            <div className={styles.cardHeader}>
                <div className={styles.userInfo}>
                    <h3 className={styles.username}>{approval.username}</h3>
                    <p className={styles.userId}>ID: {approval.id}</p>
                </div>
                <span className={getTypeBadgeClass()}>
                    {getTypeText()}
                </span>
            </div>
            <div className={styles.actions}>
                <button 
                    className={styles.approveButton}
                    onClick={() => handleApprove(approval.id, type)}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        'Processing...'
                    ) : (
                        <>
                            ✓ Approve
                        </>
                    )}
                </button>
                <button 
                    className={styles.rejectButton}
                    onClick={() => handleReject(approval.id, type)}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        'Processing...'
                    ) : (
                        <>
                            ✗ Reject
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}

export default ApprovalComponent;