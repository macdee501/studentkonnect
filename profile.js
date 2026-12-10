
window.addEventListener("load", async function () {
  try {
    await Clerk.load({
      ui: {
        ClerkUI: window.__internal_ClerkUICtor
      }
    });

    const profileContainer =
      document.getElementById("user-profile");

    const signInContainer =
      document.getElementById("sign-in");

    if (Clerk.isSignedIn) {
      // Show Clerk's full user profile
      Clerk.mountUserProfile(profileContainer);

      console.log("Signed in:", Clerk.user.id);
    } else {
      // Show sign-in screen instead
      signInContainer.style.display = "block";
      Clerk.mountSignIn(signInContainer);
    }
  } catch (error) {
    console.error("Clerk initialization failed:", error);
  }
});
