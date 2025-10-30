import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { UserRole } from '../../../config/Enums';
import styles from '../Styles/NavComponent.module.css';

const NavComponent = () => {
    const userRole = useSelector((state: any) => state.UserRole.UserRole);

    return (
        <nav className={styles.nav}>
            <NavLink 
                to="/" 
                className={({ isActive }) => 
                    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                }
            >
                🏠 Home
            </NavLink>
            
            {(userRole === UserRole.User || userRole === UserRole.Admin) && (
                <NavLink 
                    to="/question/mysubmissions"
                    className={({ isActive }) => 
                        isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                    }
                >
                    📄 My Submissions
                </NavLink>
            )}
            
            {userRole === UserRole.Admin && (
                <>
                    <NavLink 
                        to="/admin"
                        className={({ isActive }) => 
                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                        }
                    >
                        ⚙️ Admin
                    </NavLink>
                    <NavLink 
                        to="/admin/allusers"
                        className={({ isActive }) => 
                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                        }
                    >
                        👥 All Users
                    </NavLink>
                    <NavLink 
                        to="/admin/PendingQuestionApprovals"
                        className={({ isActive }) => 
                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                        }
                    >
                        ⏳ Pending Approvals
                    </NavLink>
                </>
            )}
        </nav>
    );
}

export default NavComponent;