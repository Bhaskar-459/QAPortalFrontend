import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import HeaderComponent from "./Modules/MainModule/Components/HeaderComponent";
import FooterComponent from "./Modules/MainModule/Components/FooterComponent";
import HomePage from "./Modules/MainModule/Pages/HomePage";
import QuestionAnswerPage from "./Modules/MainModule/Pages/QuestionAnswerPage";
import AdminPage from "./Modules/MainModule/Pages/AdminPage";
import { useGetUserDetailsQuery } from "./Modules/UserApi";
import { useDispatch } from "react-redux";
import RequireAuthComponent from "./Modules/AuthModule/RequireAuthComponent";
import { UserRole } from "./config/Enums";
import MySubmissionsPage from "./Modules/MainModule/Pages/MySubmisssionsPage";
import AdminAllUserPage from "./Modules/MainModule/Pages/AdminAllUserPage";
import PendingQuestionApprovals from "./Modules/MainModule/Components/PendingQuestionApprovals";
import { useSignalR } from "./Modules/MainModule/Hooks/useSignalRHook";
import { ToastContainer, toast } from 'react-toastify';
import { useWebPush } from "./Modules/MainModule/Hooks/useWebPushHook";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();
  const API_URL = import.meta.env.VITE_API_URL;

  const { data, isLoading, error } = useGetUserDetailsQuery(token ?? "", { 
    skip: !token 
  });

  const { initializeWebPush } = useWebPush(data?.data?.id || "");

  const { notifications } = useSignalR(
    `${API_URL}/notificationHub`, 
    loggedIn ? token : null
  );

  // Handle user data and login state
  useEffect(() => {
    if (data?.data?.id) {
      dispatch({ type: 'UserId/setUserId', payload: data.data.id });
      dispatch({ type: 'UserRole/setUserRole', payload: data.data.role });
      dispatch({ type: 'UserWriteAccess/setUserWriteAccess', payload: data.data.writeAccess });
      setLoggedIn(true);
    } else {
      setLoggedIn(false);
    }
  }, [data, dispatch]);

  // Handle Web Push initialization - only when user is logged in
  useEffect(() => {
    if (loggedIn && data?.data?.id) {
      initializeWebPush();
    }
  }, [loggedIn, data?.data?.id, initializeWebPush]);

  // Handle errors
  useEffect(() => {
    if (error) {
      localStorage.removeItem("token");
      setLoggedIn(false);
    }
  }, [error]);

  // Handle new notifications
  useEffect(() => {
    if (notifications.length > 0) {
      const latestNotification = notifications[notifications.length - 1];

      // Show toast notification
      switch (latestNotification.Type) {
        case 0: 
          toast.info(`${latestNotification.Title}: ${latestNotification.Message}`);
          break;
        case 1:
          toast.warn(`${latestNotification.Title}: ${latestNotification.Message}`);
          break;
        case 2:
          toast.error(`${latestNotification.Title}: ${latestNotification.Message}`);
          break;
        case 3:
          toast.success(`${latestNotification.Title}: ${latestNotification.Message}`);
          break;
        default:
          toast(`${latestNotification.Title}: ${latestNotification.Message}`);
      }
    }
  }, [notifications]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <HeaderComponent userDetails={data?.data} />

      <ToastContainer 
        position="top-right" 
        autoClose={5000} 
        closeOnClick 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
      />

      <Routes>
        <Route path="/" element={<HomePage isLoggedIn={loggedIn} />} />
        <Route
          path="/question/:id"
          element={
            <RequireAuthComponent Role={UserRole.Unregistered}>
              <QuestionAnswerPage />
            </RequireAuthComponent>
          }
        />
        <Route
          path="/question/mysubmissions"
          element={
            <RequireAuthComponent Role={UserRole.User}>
              <MySubmissionsPage />
            </RequireAuthComponent>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAuthComponent Role={UserRole.Admin}>
              <AdminPage />
            </RequireAuthComponent>
          }
        />
        <Route
          path="/admin/allusers"
          element={
            <RequireAuthComponent Role={UserRole.Admin}>
              <AdminAllUserPage />
            </RequireAuthComponent>
          }
        />
        <Route 
          path="/admin/PendingQuestionApprovals"
          element={
            <RequireAuthComponent Role={UserRole.Admin}>
              <PendingQuestionApprovals />
            </RequireAuthComponent>
          }
        />
      </Routes>
      <FooterComponent />
    </>
  );
}

export default App;