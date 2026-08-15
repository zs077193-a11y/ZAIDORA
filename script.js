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
/* =========================================
   ZAIDORA — COURSE LESSON SYSTEM
   ========================================= */

const courseData = {

    html: {

        name: "HTML Fundamentals",

        icon: "🌐",

        description:
        "Learn the foundation of modern websites.",

        lessons: [

            {
                title: "Introduction to HTML",
                description: "Understand what HTML is and how websites use it."
            },

            {
                title: "HTML Document Structure",
                description: "Learn DOCTYPE, html, head and body."
            },

            {
                title: "Headings & Paragraphs",
                description: "Create structured text content."
            },

            {
                title: "Links & Images",
                description: "Add links and images to webpages."
            },

            {
                title: "Lists & Tables",
                description: "Build useful lists and tables."
            },

            {
                title: "Forms",
                description: "Learn basic HTML form elements."
            },

            {
                title: "Semantic HTML",
                description: "Use meaningful HTML5 elements."
            },

            {
                title: "HTML Mini Project",
                description: "Build your first structured webpage."
            }

        ]

    },


    css: {

        name: "CSS Mastery",

        icon: "🎨",

        description:
        "Create beautiful and responsive designs.",

        lessons: [

            {
                title: "Introduction to CSS",
                description: "Understand how CSS styles webpages."
            },

            {
                title: "Selectors",
                description: "Learn element, class and ID selectors."
            },

            {
                title: "Colors & Backgrounds",
                description: "Style your website visually."
            },

            {
                title: "Box Model",
                description: "Understand margin, border, padding and content."
            },

            {
                title: "Flexbox",
                description: "Create flexible layouts."
            },

            {
                title: "CSS Grid",
                description: "Build powerful two-dimensional layouts."
            },

            {
                title: "Responsive Design",
                description: "Make websites work on mobile devices."
            },

            {
                title: "CSS Mini Project",
                description: "Create a premium responsive webpage."
            }

        ]

    },


    python: {

        name: "Python Basics",

        icon: "🐍",

        description:
        "Start programming with Python step by step.",

        lessons: [

            {
                title: "Introduction to Python",
                description: "Understand Python and programming basics."
            },

            {
                title: "Variables",
                description: "Store and work with information."
            },

            {
                title: "Data Types",
                description: "Learn strings, numbers and booleans."
            },

            {
                title: "Conditions",
                description: "Make decisions using if statements."
            },

            {
                title: "Loops",
                description: "Repeat tasks using loops."
            },

            {
                title: "Functions",
                description: "Create reusable blocks of code."
            },

            {
                title: "Lists & Dictionaries",
                description: "Work with useful Python collections."
            },

            {
                title: "Python Mini Project",
                description: "Build your first Python project."
            }

        ]

    },


    web: {

        name: "Web Development",

        icon: "💻",

        description:
        "Build complete websites step by step.",

        lessons: [

            {
                title: "How Websites Work",
                description: "Understand browsers, servers and websites."
            },

            {
                title: "HTML + CSS",
                description: "Combine structure and design."
            },

            {
                title: "JavaScript Basics",
                description: "Add interaction to websites."
            },

            {
                title: "DOM",
                description: "Control webpage elements with JavaScript."
            },

            {
                title: "Local Storage",
                description: "Save data inside the browser."
            },

            {
                title: "Responsive Websites",
                description: "Build mobile-friendly websites."
            },

            {
                title: "Website Project",
                description: "Build a complete website."
            },

            {
                title: "Final Challenge",
                description: "Complete your web development challenge."
            }

        ]

    }

};


/* ---------- COURSE PROGRESS STORAGE ---------- */

function getLessonProgress(){

    const saved =
        localStorage.getItem(
            "zaidoraLessonProgress"
        );

    if(!saved){

        return {};

    }

    try{

        return JSON.parse(saved);

    }catch(error){

        return {};

    }

}


/* ---------- OPEN COURSE ---------- */

function openCourse(courseId){

    const course =
        courseData[courseId];

    if(!course) return;


    document
        .querySelectorAll(".course-select")
        .forEach(button => {

            button.classList.remove("active");

        });


    const buttons =
        document.querySelectorAll(
            ".course-select"
        );


    const index =
        Object.keys(courseData)
        .indexOf(courseId);


    if(buttons[index]){

        buttons[index]
            .classList.add("active");

    }


    setText(
        "lessonCourseName",
        course.name
    );


    setText(
        "lessonIcon",
        course.icon
    );


    setText(
        "lessonCourseDescription",
        course.description
    );


    renderLessons(courseId);

}


/* ---------- RENDER LESSONS ---------- */

function renderLessons(courseId){

    const course =
        courseData[courseId];

    const progressData =
        getLessonProgress();

    const completed =
        progressData[courseId] || [];


    const list =
        document.getElementById(
            "lessonsList"
        );


    if(!list) return;


    list.innerHTML = "";


    course.lessons.forEach(
        (lesson,index) => {

            const isCompleted =
                completed.includes(index);


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "lesson-item" +
                (
                    isCompleted
                    ? " completed"
                    : ""
                );


            item.innerHTML = `

                <div class="lesson-number">
                    ${
                        isCompleted
                        ? "✓"
                        : index + 1
                    }
                </div>

                <div class="lesson-info">

                    <h4>
                        ${lesson.title}
                    </h4>

                    <p>
                        ${lesson.description}
                    </p>

                </div>

                <button
                    class="complete-btn"
                    onclick="toggleLesson(
                        '${courseId}',
                        ${index}
                    )">

                    ${
                        isCompleted
                        ? "✓ Completed"
                        : "Complete"
                    }

                </button>

            `;


            list.appendChild(item);

        }
    );


    updateLessonProgress(courseId);

}


/* ---------- COMPLETE / UNCOMPLETE ---------- */

function toggleLesson(
    courseId,
    lessonIndex
){

    const progress =
        getLessonProgress();


    if(!progress[courseId]){

        progress[courseId] = [];

    }


    const position =
        progress[courseId]
        .indexOf(lessonIndex);


    if(position === -1){

        progress[courseId]
            .push(lessonIndex);

    }else{

        progress[courseId]
            .splice(position,1);

    }


    localStorage.setItem(
        "zaidoraLessonProgress",
        JSON.stringify(progress)
    );


    renderLessons(courseId);


    updateOverallFromLessons();

}


/* ---------- LESSON PROGRESS ---------- */

function updateLessonProgress(courseId){

    const course =
        courseData[courseId];

    const progress =
        getLessonProgress();


    const completed =
        progress[courseId]
        ? progress[courseId].length
        : 0;


    const total =
        course.lessons.length;


    const percent =
        Math.round(
            (completed / total) * 100
        );


    const fill =
        document.getElementById(
            "lessonProgressFill"
        );


    const number =
        document.getElementById(
            "lessonPercent"
        );


    if(fill){

        setTimeout(function(){

            fill.style.width =
                percent + "%";

        },100);

    }


    if(number){

        number.textContent =
            percent + "%";

    }

}


/* ---------- UPDATE MAIN PROGRESS ---------- */

function updateOverallFromLessons(){

    const progress =
        getLessonProgress();


    let totalCompleted = 0;

    let totalLessons = 0;


    Object.keys(courseData)
    .forEach(courseId => {

        totalLessons +=
            courseData[
                courseId
            ].lessons.length;


        if(progress[courseId]){

            totalCompleted +=
                progress[courseId].length;

        }

    });


    const percent =
        Math.round(
            (totalCompleted /
            totalLessons) * 100
        );


    const saved =
        localStorage.getItem(
            "zaidoraUser"
        );


    if(saved){

        try{

            const user =
                JSON.parse(saved);


            user.progress =
                percent;


            user.courses =
                user.courses ||
                defaultCourses;


            localStorage.setItem(
                "zaidoraUser",
                JSON.stringify(user)
            );


            updateOverallProgress(user);

            updateAchievements(user);

        }catch(error){

            console.log(
                "Progress update error."
            );

        }

    }

}


/* ---------- INITIAL COURSE ---------- */

window.addEventListener(
    "DOMContentLoaded",
    function(){

        if(
            document.getElementById(
                "lessonsList"
            )
        ){

            openCourse("html");

        }

    }
);
