
window.addEventListener("load", async function () {

    const loading = document.getElementById("loading");
    const accountInfo = document.getElementById("account-info");
    const profileContainer = document.getElementById("user-profile");
    const signInContainer = document.getElementById("sign-in");
    const errorContainer = document.getElementById("account-error");
    const logoutBtn = document.getElementById("logoutBtn");

    try {
        // Initialise Clerk
        await Clerk.load({
            ui: {
                ClerkUI: window.__internal_ClerkUICtor
            }
        });

        loading.classList.add("hidden");

        // Check if the user is logged in
        if (Clerk.isSignedIn && Clerk.user) {

            const user = Clerk.user;

            console.log("Logged in user:", user.id);

            // Retrieve account information
            const fullName =
                user.fullName ||
                [user.firstName, user.lastName]
                    .filter(Boolean)
                    .join(" ") ||
                "Student Konnect User";

            const email =
                user.primaryEmailAddress?.emailAddress ||
                "No email available";

            const profileImage = user.imageUrl || "";

            // Display information
            document.getElementById("profile-name").textContent =
                fullName;

            document.getElementById("profile-email").textContent =
                email;

            const imageElement =
                document.getElementById("profile-image");

            if (profileImage) {
                imageElement.src = profileImage;
            } else {
                imageElement.classList.add("hidden");
            }

            // Show account information
            accountInfo.classList.remove("hidden");

            // Show Clerk's profile management component
            profileContainer.classList.remove("hidden");

            Clerk.mountUserProfile(profileContainer);

            // ==================================
            // LOGOUT FUNCTIONALITY
            // ==================================
            if (logoutBtn) {

                logoutBtn.addEventListener("click", async function () {

                    try {
                        // Disable button while signing out
                        logoutBtn.disabled = true;
                        logoutBtn.textContent = "Logging out...";

                        // End Clerk session
                        await Clerk.signOut();

                        // Redirect to homepage
                        window.location.replace("main.html");

                    } catch (error) {

                        console.error("Logout failed:", error);

                        // Restore button if logout fails
                        logoutBtn.disabled = false;
                        logoutBtn.textContent = "Log Out";

                        alert("Unable to log out. Please try again.");
                    }

                });

            }

        } else {

            // User is not signed in
            signInContainer.classList.remove("hidden");

            Clerk.mountSignIn(signInContainer, {
                routing: "hash"
            });

        }

    } catch (error) {

        console.error("Clerk initialization failed:", error);

        loading.classList.add("hidden");

        errorContainer.textContent =
            "Unable to load your account. Please refresh the page.";

        errorContainer.classList.remove("hidden");

    }

});
