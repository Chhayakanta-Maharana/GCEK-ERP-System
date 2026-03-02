const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const bcrypt = require('bcryptjs');

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "http://localhost:5000/api/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails[0].value;
                const fullName = profile.displayName;

                let user = await User.findOne({ email });

                if (!user) {
                    // Create a random high-entropy password for OAuth users because it's required by the schema
                    const randomPassword = Math.random().toString(36).slice(-10) + "A1!";
                    const hashedPassword = await bcrypt.hash(randomPassword, 10);

                    user = await User.create({
                        fullName,
                        email,
                        password: hashedPassword,
                        role: "Student",
                        isVerified: true,
                        isLoggedIn: true,
                        lastLogin: new Date()
                    });
                } else {
                    // Update login status for existing users logging in via Google
                    user.isVerified = true;
                    user.isLoggedIn = true;
                    user.lastLogin = new Date();
                    await user.save();
                }

                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

module.exports = passport;
