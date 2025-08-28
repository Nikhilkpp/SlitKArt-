import axios from 'axios';
import session from 'express-session';



const googleLogin = async(req,res)=>{
    try {
        const GOOGLE_CLIENT_ID = process.env.CLIENT_ID;
        const GOOGLE_CLIENT_SECRET = process.env.CLIENT_SECRET;
        const GOOGLE_REDIRECT_URI = `${process.env.BACKEND_URI}/auth/google/callback`;


        const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";
        const options = {
        client_id: GOOGLE_CLIENT_ID,
        redirect_uri: GOOGLE_REDIRECT_URI,
        response_type: "code",
        scope: "openid email profile",
        access_type: "offline",
        prompt: "consent"
      };
      const qs = new URLSearchParams(options).toString();
      res.redirect(`${rootUrl}?${qs}`);
        
    } catch (error) {
        res.status(500).send("Authentication failed");
        
    }
}
const googleLoginCallback=async(req,res)=>{
    const GOOGLE_CLIENT_ID = process.env.CLIENT_ID;
    const GOOGLE_CLIENT_SECRET = process.env.CLIENT_SECRET;
    const GOOGLE_REDIRECT_URI = "http://localhost:3000/auth/google/callback";

    const code = req.query.code;

    try {
        // Exchange code for tokens
        const tokenRes = await axios.post("https://oauth2.googleapis.com/token", {
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code"
        });

        const { id_token, access_token,refresh_token } = tokenRes.data;

        //using token find user info
        const userRes = await axios.get(
        `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${access_token}`,
        { headers: { Authorization: `Bearer ${id_token}` } }
        );

        const user = userRes.data;
        console.log("User Info:", user);
        //saving in the seesion

        req.session.user = user;

        // Redirect frontend
        // res.redirect("http://localhost:5173/dashboard");

        res.json({
            tokens:{id_token,access_token,refresh_token},
            user
        })
    } catch (error) {
        console.error("Error exchanging code:", error.response?.data || error.message);
        res.status(500).send("Authentication failed");
    }

}


export default {
    googleLogin,
    googleLoginCallback
}