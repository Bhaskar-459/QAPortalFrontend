import type { UserDetails } from '../../../config/Types/UserTypes';
import { UserRole, ApprovalStatus } from '../../../config/Enums';
import styles from '../Styles/HeaderComponent.module.css';
import { useState } from 'react';
import LoginRegisterForm from './LoginRegisterForm';
import { WriteAccess } from '../../../config/Enums';
import { useApplyForAdminMutation, useApplyForPostAccessMutation } from '../../UserApi';
import NavComponent from './NavComponent';
import GoogleAuthButtonComponent from './GoogleAuthButtonComponent';
import ChatBotComponent from './ChatBotComponent';

type HeaderComponentProps = {
  userDetails?: UserDetails;
};

const HeaderComponent = ({ userDetails }: HeaderComponentProps) => {
  const [showForm, setShowForm] = useState<'Login' | 'Register' | null>(null);
  const [applyForAdmin, { isLoading: adminLoading }] = useApplyForAdminMutation();
  const [applyForPostAccess, { isLoading: postAccessLoading }] = useApplyForPostAccessMutation();
  
  const handleApplyForAdmin = async () => {
    try {
      await applyForAdmin().unwrap();
      alert("Applied for Admin. Please wait for approval.");
    } catch (error) {
      alert("Error occurred while applying for Admin");
    }
  };

  const handleRequestPostAccess = async () => {
    try {
      await applyForPostAccess().unwrap();
      alert("Requested for Post Access. Please wait for approval.");
    } catch (error) {
      alert("Error occurred while requesting for Post Access");
    }
  };

  return (
    <>
      <NavComponent />
      <div className={styles.header}>
        {!userDetails ? (
          <div className={styles.guestWelcome}>
            <h1>Welcome, Guest!</h1>
            <p>Please login or register to continue</p>
            <div className={styles.guestButtons}>
              <button 
                className={styles.primaryButton}
                onClick={() => setShowForm('Login')}
              >
                Login
              </button>
              <button 
                className={styles.primaryButton}
                onClick={() => setShowForm('Register')}
              >
                Register
              </button>
              <GoogleAuthButtonComponent />
            </div>
            {showForm && (
              <div className={styles.formContainer}>
                <LoginRegisterForm formType={showForm} setShowForm={() => setShowForm(null)} />
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Chat Bot positioned on the side with high z-index */}
            <div className={styles.chatBotWrapper}>
              <ChatBotComponent />
            </div>
            
            <div className={styles.userWelcome}>
              <h1>Welcome, {userDetails.username}! 👋</h1>

              <div className={styles.statusContainer}>
                <div className={styles.statusItem}>
                  <div className={styles.statusLabel}>Role</div>
                  <div className={styles.statusValue}>{UserRole[userDetails.role]}</div>
                </div>
                <div className={styles.statusItem}>
                  <div className={styles.statusLabel}>Registration Status</div>
                  <div className={styles.statusValue}>{ApprovalStatus[userDetails.approvalStatusForUser]}</div>
                </div>
                <div className={styles.statusItem}>
                  <div className={styles.statusLabel}>Post Access</div>
                  <div className={styles.statusValue}>{WriteAccess[userDetails.writeAccess]}</div>
                </div>
              </div>

              {userDetails.approvalStatusForAdmin === ApprovalStatus.Pending && (
                <div className={styles.pendingNotice}>
                  ⏳ Your Admin application is under review
                </div>
              )}

              <div className={styles.buttonGroup}>
                <button 
                  className={styles.dangerButton}
                  onClick={() => { 
                    localStorage.removeItem('token'); 
                    window.location.reload(); 
                  }}
                >
                  Logout
                </button>
                
                {userDetails && userDetails.role !== UserRole.Admin && (
                  <button 
                    className={styles.secondaryButton}
                    onClick={handleApplyForAdmin}
                    disabled={adminLoading || userDetails.approvalStatusForAdmin === ApprovalStatus.Pending}
                  >
                    {adminLoading ? 'Applying...' : 
                     userDetails.approvalStatusForAdmin === ApprovalStatus.Pending ? 'Applied for Admin' : 
                     'Apply For Admin'}
                  </button>
                )}
                
                {userDetails && userDetails.writeAccess === WriteAccess.ReadOnly && (
                  <button 
                    className={styles.warningButton}
                    onClick={handleRequestPostAccess}
                    disabled={postAccessLoading}
                  >
                    {postAccessLoading ? 'Requesting...' : 'Request Post Access'}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default HeaderComponent;