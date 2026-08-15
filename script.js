/* =========================================
   ZAIDORA — PREMIUM DASHBOARD JAVASCRIPT
   ========================================= */


/* ---------- ELEMENTS ---------- */

const form = document.getElementById("profileForm");
const loginCard = document.getElementById("loginCard");
const dashboard = document.getElementById("dashboard");


/* ---------- DEFAULT COURSE DATA ---------- */

const defaultCourses = [
    {
        name: "HTML Fundamentals",
        progress: 75
    },
    {
        name: "CSS Mastery",
        progress: 55
    },
    {
        name: "Python Basics",
        progress: 35
    },
    {
        name: "Web Development",
        progress: 20
    }
];


/* ---------- CREATE USER ---------- */

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const gender =
            document.getElementById("gender").value;

        const age =
            document.getElementById("age").value;


        /* MOBILE VALIDATION */

        if (!/^[0-9]{10}$/.test(mobile)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;
        }


        /* SAVE USER */

        const user = {

            name: name,

            mobile: mobile,

            email: email,

            gender: gender,

            age: age,

            progress: 35,

            courses: defaultCourses,

            createdAt: new Date().toISOString()

        };


        localStorage.setItem(
            "zaidoraUser",
            JSON.stringify(user)
        );


        showDashboard(user);

    });

}


/* ---------- SHOW DASHBOARD ---------- */

function showDashboard(user) {

    if (!loginCard || !dashboard) return;


    loginCard.style.display = "none";

    dashboard.style.display = "block";


    /* PROFILE */

    setText("displayName", user.name);

    setText("displayName2", user.name);

    setText("displayMobile", user.mobile);

    setText("displayEmail", user.email);

    setText("displayGender", user.gender);

    setText("displayAge", user.age);


    /* OVERALL PROGRESS */

    updateOverallProgress(user);


    /* COURSE PROGRESS */

    updateCourses(user);


    /* ACHIEVEMENTS */

    updateAchievements(user);


    /* SMOOTH PAGE START */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ---------- SAFE TEXT ---------- */

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value || "—";

    }

}


/* ---------- OVERALL PROGRESS ---------- */

function updateOverallProgress(user) {

    const progress =
        Math.max(
            0,
            Math.min(
                100,
                Number(user.progress) || 0
            )
        );


    const fill =
        document.getElementById("progressFill");

    const percent =
        document.getElementById("percent");


    if (fill) {

        fill.style.width = "0%";


        setTimeout(function() {

            fill.style.width =
                progress + "%";

        }, 250);

    }


    if (percent) {

        animateNumber(
            percent,
            0,
            progress,
            1200
        );

    }

}


/* ---------- COURSE PROGRESS ---------- */

function updateCourses(user) {

    const courses =
        user.courses || defaultCourses;


    const courseBars =
        document.querySelectorAll(
            ".course-fill"
        );


    courseBars.forEach(function(bar, index) {

        const course =
            courses[index];


        if (!course) return;


        const progress =
            Math.max(
                0,
                Math.min(
                    100,
                    Number(course.progress) || 0
                )
            );


        bar.style.width = "0%";


        setTimeout(function() {

            bar.style.width =
                progress + "%";

        }, 350 + index * 150);

    });

}


/* ---------- NUMBER ANIMATION ---------- */

function animateNumber(
    element,
    start,
    end,
    duration
) {

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const value =
            Math.floor(
                start +
                (end - start) *
                progress
            );


        element.textContent =
            value + "%";


        if (progress < 1) {

            requestAnimationFrame(update);

        }

    }


    requestAnimationFrame(update);

}


/* ---------- ACHIEVEMENTS ---------- */

function updateAchievements(user) {

    const progress =
        Number(user.progress) || 0;


    const achievements =
        document.querySelectorAll(
            ".achievement"
        );


    achievements.forEach(function(item) {

        item.classList.remove(
            "unlocked"
        );

    });


    /*
       Achievement rules:

       0%  = First Step
       25% = Learning Streak
       50% = Explorer
       100% = Champion
    */


    if (achievements[0]) {

        achievements[0]
            .classList.add("unlocked");

    }


    if (progress >= 25 &&
        achievements[1]) {

        achievements[1]
            .classList.add("unlocked");

    }


    if (progress >= 50 &&
        achievements[2]) {

        achievements[2]
            .classList.add("unlocked");

    }


    if (progress >= 100 &&
        achievements[3]) {

        achievements[3]
            .classList.add("unlocked");

    }

}


/* ---------- LOGOUT ---------- */

function logout() {

    const confirmLogout =
        confirm(
            "Do you want to logout from ZAIDORA?"
        );


    if (!confirmLogout) return;


    localStorage.removeItem(
        "zaidoraUser"
    );


    location.reload();

}


/* ---------- LOAD SAVED USER ---------- */

window.addEventListener(
    "DOMContentLoaded",
    function() {

        const saved =
            localStorage.getItem(
                "zaidoraUser"
            );


        if (!saved) {

            return;

        }


        try {

            const user =
                JSON.parse(saved);


            if (!user.name) {

                localStorage.removeItem(
                    "zaidoraUser"
                );

                return;

            }


            showDashboard(user);


        } catch (error) {

            console.error(
                "ZAIDORA user data error:",
                error
            );


            localStorage.removeItem(
                "zaidoraUser"
            );

        }

    }
);


/* ---------- ADD COURSE DATA IF MISSING ---------- */

function repairUserData() {

    const saved =
        localStorage.getItem(
            "zaidoraUser"
        );


    if (!saved) return;


    try {

        const user =
            JSON.parse(saved);


        if (!user.courses) {

            user.courses =
                defaultCourses;

            localStorage.setItem(
                "zaidoraUser",
                JSON.stringify(user)
            );

        }


        if (
            typeof user.progress !==
            "number"
        ) {

            user.progress = 35;

            localStorage.setItem(
                "zaidoraUser",
                JSON.stringify(user)
            );

        }

    } catch (error) {

        console.log(
            "Data repair skipped."
        );

    }

}


repairUserData();
