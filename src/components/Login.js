import { useState } from "react";
import Header from "./Header";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BG_URL } from "../utils/constants";

const Login = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const dispatch = useDispatch();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      dispatch(
        addUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
        })
      );
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div>
      <Header />

      {/* Background */}
      <div className="absolute">
        <img className="h-screen w-screen" src={BG_URL} alt="background" />
      </div>

      {/* Login Card */}
      <div className="w-full md:w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
        <h1 className="font-bold text-3xl py-4">Sign In</h1>

        {errorMessage && (
          <p className="text-red-500 font-bold text-lg py-2">
            {errorMessage}
          </p>
        )}

        <button
          className="p-4 my-6 bg-red-700 w-full rounded-lg hover:bg-red-800 transition"
          onClick={handleGoogleSignIn}
        >
          Sign in with Google
        </button>

        <p className="text-gray-400 text-sm text-center">
          Google authentication enabled
        </p>
      </div>
    </div>
  );
};

export default Login;
