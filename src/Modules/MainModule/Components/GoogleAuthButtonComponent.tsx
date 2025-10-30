import { GoogleLogin } from '@react-oauth/google';
import { useGoogleLoginMutation } from '../../UserApi';

const GoogleAuthButtonComponent = () => {
      const [googleLogin] = useGoogleLoginMutation();

  const responseMessage = (response: any) => {
          googleLogin({ token: response.credential }).unwrap()
          .then((payload) => {
              localStorage.setItem("token", payload.data.token);
              window.location.reload();
          })
          .catch(() => {
              alert("Login Failed! Please try again later.");
          });
      };
      const errorMessage = () => {
          alert("Login Failed! Please try again later.");
      };
  return (
    <>
    <GoogleLogin onSuccess={responseMessage} onError={errorMessage} />
    </>
  )
}

export default GoogleAuthButtonComponent