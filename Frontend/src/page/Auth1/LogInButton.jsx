import { loginWihGoogle } from "@/redux/Auth/Action";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useDispatch, useSelector } from "react-redux";
import showToastMessage from "../Toast/Toastify";

const LogInButton = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((auth) => auth);
  // console.log('auth',auth);

  //     aud: "409915754872-5769k705ouh077bj0l5lc7kjke9h40q6.apps.googleusercontent.com"

  // azp: "409915754872-5769k705ouh077bj0l5lc7kjke9h40q6.apps.googleusercontent.com"

  // email: "csbsccs079@gmail.com"

  // email_verified: true

  // exp: 1734782548

  // family_name: "BscCS"

  // given_name: "Cs2052"

  // iat: 1734778948

  // iss: "https://accounts.google.com"

  // jti: "4499cae3469dd2d949bd68c26516b868138c42f8"

  // name: "Cs2052 BscCS"

  // nbf: 1734778648

  // picture: "https://lh3.googleusercontent.com/a/ACg8ocJjZOognoM_MSPcOu0HQ0x3o4RkeSvNS1QQQK0hY4PVC62gPQ=s96-c"

  // sub: "117248609111013163733"

  return (
    <div className=" opacity-80  hover:opacity-95">
      <GoogleLogin
        onSuccess={(res) => {
          const decode = jwtDecode(res.credential);
          console.log("Login Success :", decode);
          try {
            dispatch(loginWihGoogle({ email: decode.email }));
          } catch (error) {
            showToastMessage({ value: "error", msg: error.message });
          }
        }}
        onError={(e) => {
          console.log("Login Failed", e);
        }}
      />
    </div>
  );
};

export default LogInButton;
