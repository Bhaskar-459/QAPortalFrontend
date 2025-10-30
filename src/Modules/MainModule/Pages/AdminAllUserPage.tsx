
import { useGetAllUsersQuery } from '../../AdminApi'
import type { UserDetails } from '../../../config/Types/UserTypes';
import { ApprovalStatus, UserRole, WriteAccess } from '../../../config/Enums';
import { usePostApprovePostMutation , usePostApproveAdminMutation , usePostApproveUserMutation , useDeleteUserMutation } from '../../AdminApi';
import styles from "../Styles/AdminAllUsers.module.css"

const AdminAllUserPage = () => {
  const { data, error, isLoading } = useGetAllUsersQuery();
  const [deleteUser, { isLoading: deleteLoading }] = useDeleteUserMutation();
  
  const handleDeleteUser = async (userId: number, username: string) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await deleteUser({ userId }).unwrap();
      console.log(`User with ID ${userId} deleted successfully.`);
      alert('User deleted successfully');
    } catch (err) {
      console.error('Failed to delete the user: ', err);
      alert('Error deleting user');
    }
  }

  if (isLoading) return <div className={styles.loading}>Loading users...</div>;
  if (error) return <div className={styles.error}>Error loading users</div>;
  
  const users = data?.data || [];

  const getStats = () => {
    const totalUsers = users.length;
    const approvedUsers = users.filter((user: any) => user.approvalStatusForUser === ApprovalStatus.Approved).length;
    const adminUsers = users.filter((user: any) => user.approvalStatusForAdmin === ApprovalStatus.Approved).length;
    const writeAccessUsers = users.filter((user: any) => user.writeAccess === WriteAccess.ReadWrite).length;

    return { totalUsers, approvedUsers, adminUsers, writeAccessUsers };
  };

  const stats = getStats();

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>User Management</h1>
      
      {/* Stats Overview */}
      <div className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>{stats.totalUsers}</div>
          <div className={styles.statLabel}>Total Users</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>{stats.approvedUsers}</div>
          <div className={styles.statLabel}>Approved Users</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>{stats.adminUsers}</div>
          <div className={styles.statLabel}>Admin Users</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>{stats.writeAccessUsers}</div>
          <div className={styles.statLabel}>Write Access</div>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
            <tr>
              <th className={styles.tableHeader}>ID</th>
              <th className={styles.tableHeader}>Username</th>
              <th className={styles.tableHeader}>Role</th>
              <th className={styles.tableHeader}>User Approval</th>
              <th className={styles.tableHeader}>Admin Approval</th>
              <th className={styles.tableHeader}>Write Access</th>
              <th className={styles.tableHeader}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user: UserDetails) => (
                <tr key={user.id} className={styles.tableRow}>
                  <td className={styles.idCell}>{user.id}</td>
                  <td className={styles.usernameCell}>{user.username}</td>
                  <td className={styles.roleCell}>{UserRole[user.role]}</td>
                  
                  {/* User Approval Status */}
                  <td className={styles.statusCell}>
                    <span className={`${styles.statusBadge} ${
                      user.approvalStatusForUser === ApprovalStatus.Approved ? styles.statusApproved :
                      user.approvalStatusForUser === ApprovalStatus.Pending ? styles.statusPending :
                      styles.statusRejected
                    }`}>
                      {ApprovalStatus[user.approvalStatusForUser]}
                    </span>
                    {user.username !== "superadmin" && (
                      <ButtonComponent user={user} type="user" />
                    )}
                  </td>
                  
                  {/* Admin Approval Status */}
                  <td className={styles.statusCell}>
                    <span className={`${styles.statusBadge} ${
                      user.approvalStatusForAdmin === ApprovalStatus.Approved ? styles.statusApproved :
                      user.approvalStatusForAdmin === ApprovalStatus.Pending ? styles.statusPending :
                      styles.statusRejected
                    }`}>
                      {ApprovalStatus[user.approvalStatusForAdmin]}
                    </span>
                    {user.username !== "superadmin" && (
                      <ButtonComponent user={user} type="admin" />
                    )}
                  </td>
                  
                  {/* Write Access Status */}
                  <td className={styles.statusCell}>
                    <span className={`${styles.statusBadge} ${
                      user.writeAccess === WriteAccess.ReadWrite ? styles.statusReadWrite : styles.statusReadOnly
                    }`}>
                      {WriteAccess[user.writeAccess]}
                    </span>
                    {user.username !== "superadmin" && (
                      <ButtonComponent user={user} type="write" />
                    )}
                  </td>
                  
                  {/* Delete Action */}
                  <td className={styles.actionsCell}>
                    {user.username !== "superadmin" && (
                      <button 
                        className={styles.deleteButton}
                        onClick={() => handleDeleteUser(user.id, user.username)}
                        disabled={deleteLoading}
                      >
                        {deleteLoading ? 'Deleting...' : 'Delete User'}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  <div className={styles.emptyIcon}>👥</div>
                  <div className={styles.emptyTitle}>No Users Found</div>
                  <div className={styles.emptySubtitle}>There are no users in the system yet.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className={styles.superadminNote}>
        Note: Superadmin user is protected and cannot be modified or deleted.
      </div>
    </div>
  )
}
const ButtonComponent = ({ user, type }: { user: UserDetails, type: string }) => {
  const [postApprovePost, { isLoading: postLoading }] = usePostApprovePostMutation();
  const [postApproveAdmin, { isLoading: adminLoading }] = usePostApproveAdminMutation();
  const [postApproveUser, { isLoading: userLoading }] = usePostApproveUserMutation();

  const isLoading = postLoading || adminLoading || userLoading;

  let displayText = "";
  let buttonClass = "";
  
  if (type === "user") {
    const isApproved = user.approvalStatusForUser === ApprovalStatus.Approved;
    displayText = isApproved ? "Revoke" : "Approve";
    buttonClass = isApproved ? styles.compactRevoke : styles.compactApprove;
  } else if (type === "admin") {
    const isApproved = user.approvalStatusForAdmin === ApprovalStatus.Approved;
    displayText = isApproved ? "Revoke" : "Approve";
    buttonClass = isApproved ? styles.compactRevoke : styles.compactApprove;
  } else if (type === "write") {
    const hasWriteAccess = user.writeAccess === WriteAccess.ReadWrite;
    displayText = hasWriteAccess ? "Revoke" : "Grant";
    buttonClass = hasWriteAccess ? styles.compactRevoke : styles.compactGrant;
  }

  const handleButtonClick = async (userId: number, type: string) => {
    try {
      if (type === "user") {
        await postApproveUser({ 
          userId, 
          isApproved: user.approvalStatusForUser !== ApprovalStatus.Approved 
        }).unwrap();
      } else if (type === "admin") {
        await postApproveAdmin({ 
          userId, 
          isApproved: user.approvalStatusForAdmin !== ApprovalStatus.Approved 
        }).unwrap();
      } else if (type === "write") {
        await postApprovePost({ 
          userId, 
          isApproved: user.writeAccess !== WriteAccess.ReadWrite 
        }).unwrap();
      }
    } catch (error) {
      console.error(`Error updating ${type}:`, error);
      alert(`Error updating ${type} status`);
    }
  }

  return (
    <div className={styles.actionsContainer}>
      <button 
        className={buttonClass}
        onClick={() => handleButtonClick(user.id, type)}
        disabled={isLoading}
        title={`${displayText} ${type} access`}
      >
        {isLoading ? '...' : displayText}
      </button>
    </div>
  )
}

export default AdminAllUserPage