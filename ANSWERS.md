# Week 14 - Auth0 and Express

## Exercise 1 - Improve the profile page

### Which fields did you find in the /profile response?
### Which ones did you not expect?

The response contained email, email_verified, name,
nickname, picture, sid, sub and updated_at.

I did not expect to receive a session identifier (sid),
a unique user identifier (sub) or information about when
the profile was last updated. I also noticed that
given_name and family_name were missing, which explains
why the fallback to name is useful.

## Auth0 compared to Firebase

### What was different about Auth0 compared to Firebase?
### Did you find it easier or harder?

In the Firebase assignment, the frontend handled
authentication and sent a token to the backend.

In this Auth0 assignment, the backend handles
authentication and uses a session cookie instead.
Protected routes use requiresAuth(), and the frontend
sends the cookie using withCredentials: true.

I found Auth0 slightly easier because the backend
handles most of the authentication logic and I do not
have to manage tokens manually in the frontend.