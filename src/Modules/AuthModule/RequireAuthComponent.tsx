import React, { useEffect } from 'react';
import { useGetUserDetailsQuery } from '../UserApi';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../config/Enums';

interface RequireAuthComponentProps {
    children: React.ReactNode;
    Role: number;
}


const RequireAuthComponent = ({ children, Role }: RequireAuthComponentProps) => {
    const navigate = useNavigate();
    const hierarchy = [UserRole.Unregistered, UserRole.User, UserRole.Admin];
    const token = localStorage.getItem("token");
    const { data: user } = useGetUserDetailsQuery(token ?? "", { skip: !token });

    const userDetails = user?.data;

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }
        if (userDetails && userDetails.role !== Role) {
            const userRoleIndex = hierarchy.indexOf(userDetails.role);
            const requiredRoleIndex = hierarchy.indexOf(Role);
            if (userRoleIndex < requiredRoleIndex) {
                navigate("/");
            }
        }
    }, [token, user, Role]);


    return <>{children}</>;
}

export default RequireAuthComponent;