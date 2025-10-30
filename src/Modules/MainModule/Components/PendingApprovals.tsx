
import { useGetPendingApprovalsForAdminQuery, useGetPendingApprovalsForPostQuery, useGetPendingApprovalsForUserQuery } from "../../AdminApi"
import ApprovalComponent from './ApprovalComponent'
import { ApprovalType } from '../../../config/Enums'
import styles from '../Styles/PendingApprovals.module.css'

const PendingApprovals = () => {
  const { data: userApprovals, isLoading: userLoading } = useGetPendingApprovalsForUserQuery()
  const { data: adminApprovals, isLoading: adminLoading } = useGetPendingApprovalsForAdminQuery()
  const { data: postApprovals, isLoading: postLoading } = useGetPendingApprovalsForPostQuery()


  const getApprovalCount = (data: any) => {
    return data?.data?.length || 0
  }

  const totalApprovals = 
    getApprovalCount(userApprovals) + 
    getApprovalCount(adminApprovals) + 
    getApprovalCount(postApprovals)

  if (userLoading || adminLoading || postLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading approvals...</div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Pending Approvals</h1>
      
      {/* Stats Overview */}
      {totalApprovals > 0 && (
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{getApprovalCount(userApprovals)}</div>
            <div className={styles.statLabel}>User Approvals</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{getApprovalCount(adminApprovals)}</div>
            <div className={styles.statLabel}>Admin Approvals</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{getApprovalCount(postApprovals)}</div>
            <div className={styles.statLabel}>Post Approvals</div>
          </div>
        </div>
      )}

      {/* User Approvals Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeader}>
          Pending User Approvals
          <span className={`${styles.typeBadge} ${styles.userType}`}>
            {getApprovalCount(userApprovals)} Pending
          </span>
        </h2>
        {userApprovals?.data && userApprovals.data.length > 0 ? (
          <ul className={styles.approvalsList}>
            {userApprovals.data.map((approval: any) => (
              <li key={approval.id} className={styles.approvalItem}>
                <ApprovalComponent approval={approval} type={ApprovalType.User} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.noApprovalsMessage}>
            No pending user approvals at this time.
          </div>
        )}
      </section>

      {/* Admin Approvals Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeader}>
          Pending Admin Approvals
          <span className={`${styles.typeBadge} ${styles.adminType}`}>
            {getApprovalCount(adminApprovals)} Pending
          </span>
        </h2>
        {adminApprovals?.data && adminApprovals.data.length > 0 ? (
          <ul className={styles.approvalsList}>
            {adminApprovals.data.map((approval: any) => (
              <li key={approval.id} className={styles.approvalItem}>
                <ApprovalComponent approval={approval} type={ApprovalType.Admin} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.noApprovalsMessage}>
            No pending admin approvals at this time.
          </div>
        )}
      </section>

      {/* Post Approvals Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeader}>
          Pending Post Access Approvals
          <span className={`${styles.typeBadge} ${styles.postType}`}>
            {getApprovalCount(postApprovals)} Pending
          </span>
        </h2>
        {postApprovals?.data && postApprovals.data.length > 0 ? (
          <ul className={styles.approvalsList}>
            {postApprovals.data.map((approval: any) => (
              <li key={approval.id} className={styles.approvalItem}>
                <ApprovalComponent approval={approval} type={ApprovalType.Post} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.noApprovalsMessage}>
            No pending post access approvals at this time.
          </div>
        )}
      </section>

      {/* Empty State */}
      {totalApprovals === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>✅</div>
          <div className={styles.emptyTitle}>All Caught Up!</div>
          <div className={styles.emptySubtitle}>
            There are no pending approvals at this time.
          </div>
        </div>
      )}
    </div>
  )
}

export default PendingApprovals