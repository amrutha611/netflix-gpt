import { useState } from "react";
import Header from "./Header.jsx";



const Login = () => {

    const [isSignInForm, SetIsSignInForm] = useState(true);

    const toggleSignInForm = () => {
        SetIsSignInForm(!isSignInForm);
    }
    return (
        <div>
            <Header />
            <div className="backgroud">
                <img
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/6fd9d446-cd78-453a-8c9c-417ed3e00422/web/IN-en-20251117-TRIFECTA-perspective_2fe4e381-977f-49fd-a7f4-1da0bcf09429_small.jpg"
                    alt="logo"
                />
            </div>
            <form className="sign">
                <h1 className="add">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
                {!isSignInForm && (
                    <input type="text" placeholder="Full Name" className="one" />
                )}

                <input type="text" placeholder="Email Address" className="one" />
                <input type="password" placeholder="Password" className="two" />

                <button className="three">
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className="signup" onClick={toggleSignInForm}>
                    {isSignInForm
                        ? "New to Netflix? Sign Up Now"
                        : "Already registered? Sign In Now"}
                </p>
            </form>


        </div >
    )
}

export default Login;