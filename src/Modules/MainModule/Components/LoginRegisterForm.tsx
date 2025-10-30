import { useState } from "react"
import { useLoginMutation } from "../../UserApi"
import { useRegisterMutation } from "../../UserApi"


interface LoginRegisterFormProps {
  formType: string;
  setShowForm: (show: boolean) => void;
}

const LoginRegisterForm = ({formType , setShowForm}: LoginRegisterFormProps) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [login , { isLoading: isLoggingIn }] = useLoginMutation()
  const [register , { isLoading: isRegistering }] = useRegisterMutation()
  

  
  // Initialize useWebPush with the loggedInUserId
  // const { initializeWebPush } = useWebPush(loggedInUserId || "")

  // Use useEffect to trigger Web Push initialization when userId is set

  const handleSubmit = () => {
    if (formType === "Login") {
      login({ username, password }).unwrap()
        .then((response) => {
          localStorage.setItem("token", response.data.token);
          const userId = response.data.userId;
          alert("Login successful!");
          setShowForm(false);
          console.log("Logged in user ID:", userId);
          
        })
        .catch((err) => {
          alert("Login failed. Please check your credentials.");
          console.error(err);
        });
    } else {
      register({ username, password ,email : userEmail}).unwrap().then(() => {
        alert("Registration successful! Please log in.");
        setShowForm(false);
      })
      .catch(() => {
        alert("Registration failed. Please try again.");
      });
    }
  }

  if (isLoggingIn || isRegistering) {
    return <div>Loading...</div>
  }

  return (
    <>
    {formType==="Register" && <input type="text" placeholder="Email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />}
    <input type="text" placeholder={`${formType} Username`} value={username} onChange={(e) => setUsername(e.target.value)} />
    <input type="password" placeholder={`${formType} Password`} value={password} onChange={(e) => setPassword(e.target.value)} />

    <button onClick={handleSubmit}>{formType}</button>
    </>
  )
}

export default LoginRegisterForm