/* ==================================================
   CONFIG
================================================== */

const DISCORD_ID = "653144449777664010";


/* ==================================================
   STATE
================================================== */

let zIndexCounter = 20;
let soundEnabled = true;
let musicPlaying = false;

const clickSound = document.getElementById("clickSound");
const music = document.getElementById("bgMusic");

const notes = [
    document.getElementById("note1"),
    document.getElementById("note2"),
    document.getElementById("note3"),
    document.getElementById("note4"),
    document.getElementById("note5")
];


/* ==================================================
   UTILITIES
================================================== */

function playClick() {
    if (!soundEnabled) return;

    clickSound.currentTime = 0;
    clickSound.play().catch(() => { });
}

function playRandomNote() {
    if (!soundEnabled) return;

    const note = notes[Math.floor(Math.random() * notes.length)];
    if (!note) return;

    note.currentTime = 0;
    note.play().catch(() => { });
}


/* ==================================================
   THEME + AUDIO CONTROLS
================================================== */

function toggleDark() {

    if (soundEnabled) {
        uiSwitchSound.currentTime = 0;
        uiSwitchSound.play().catch(() => { });
    }

    document.body.classList.toggle("dark");
}

function toggleMusic() {

    const cat = document.querySelector(".cat-invite");

    playClick();
    if (!soundEnabled) return;

    if (musicPlaying) {
        // Pause
        music.pause();
        cat.classList.remove("cat-dance");
        cat.classList.remove("music-active");
    } else {
        // Play
        music.play().catch(() => { });
        cat.classList.add("cat-dance");
        cat.classList.add("music-active");
    }

    musicPlaying = !musicPlaying;
}

function toggleSound() {

    soundEnabled = !soundEnabled;

    document.body.classList.toggle("muted");

    if (soundEnabled) {
        uiToggleSound.currentTime = 0;
        uiToggleSound.play().catch(() => { });
    }

    if (!soundEnabled) {
        clickSound.pause();
        music.pause();
    } else if (musicPlaying) {
        music.play().catch(() => { });
    }
}

/* ==================================================
   DISCORD AVATAR
================================================== */

async function loadDiscordAvatar() {
    try {
        const res = await fetch(
            `https://api.lanyard.rest/v1/users/${DISCORD_ID}`
        );

        const data = await res.json();
        if (!data.success) return;

        const user = data.data.discord_user;

        // Check if animated avatar
        const isAnimated = user.avatar.startsWith("a_");

        const format = isAnimated ? "gif" : "png";

        const avatarURL =
            `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${format}?size=256`;

        const img = document.getElementById("discordAvatar");
        if (img) img.src = avatarURL;

    } catch (err) {
        console.error("Discord avatar failed:", err);
    }
}


/* ==================================================
   WINDOW CONTENT
================================================== */

function getAboutContent() {
    return `
        <div class="about-top">
            <div class="about-image">
                <img id="discordAvatar" src="" alt="avatar">
            </div>

            <div class="about-info">
                <h2 class="about-name">Shayna Goles</h2>
                <p class="about-sub">
                    PH-based web & graphic designer · video editor · social media manager
                </p>
            </div>
        </div>

        <div class="about-divider"></div>

        <div class="about-section">
            <h3>EDUCATION</h3>
            <p>
                <strong>Bachelor of Science in Computer Science</strong><br>
                <span class="grad-date">Graduated April 2024</span>
            </p>
        </div>

        <div class="about-section">
            <h3>OTHER INTERESTS</h3>
            <p>
                Outside of design and development, I enjoy 
                <span class="highlight">gaming</span>,
                <span class="highlight">playing guitar</span>,
                and staying active through the
                <span class="highlight">gym</span>.
            </p>
        </div>

        <div class="about-section">
            <h3>LANGUAGE PROFICIENCY</h3>
            <p>
                I am fluent in <span class="highlight">English</span> 
                and a native speaker of 
                <span class="highlight">Filipino</span>.
            </p>
        </div>
    `;
}


function getWorkContent() {
    return `
        <div class="work-intro">
            <p>
                Accepting work offers via
                <a href="mailto:your@email.com" class="work-email">
                    work email
                </a> ✨
            </p>
        </div>

        <div class="skills-wrapper">

            <div class="skills-column">
                <h3>CREATIVE TOOLS</h3>
                <div class="skill-tags">
                    <span onmouseenter="playRandomNote()">Canva</span>
                    <span onmouseenter="playRandomNote()">Adobe Photoshop</span>
                    <span onmouseenter="playRandomNote()">CapCut</span>
                    <span onmouseenter="playRandomNote()">DaVinci Resolve</span>
                    <span onmouseenter="playRandomNote()">Visual Studio Code</span>
                </div>
            </div>

            <div class="skills-column">
                <h3>WEB & FUNNELS</h3>
                <div class="skill-tags">
                    <span onmouseenter="playRandomNote()">WordPress</span>
                    <span onmouseenter="playRandomNote()">Wix</span>
                    <span onmouseenter="playRandomNote()">Duda</span>
                    <span onmouseenter="playRandomNote()">GoHighLevel</span>
                </div>
            </div>

            <div class="skills-column">
                <h3>MARKETING & COLLAB</h3>
                <div class="skill-tags">
                    <span onmouseenter="playRandomNote()">Meta Business Suite</span>
                    <span onmouseenter="playRandomNote()">Google Workspace</span>
                    <span onmouseenter="playRandomNote()">Trello</span>
                    <span onmouseenter="playRandomNote()">ClickUp</span>
                    <span onmouseenter="playRandomNote()">Slack</span>
                </div>
            </div>

            <div class="skills-column">
                <h3>DEVELOPMENT</h3>
                <div class="skill-tags">
                    <span onmouseenter="playRandomNote()">HTML / CSS</span>
                    <span onmouseenter="playRandomNote()">JavaScript</span>
                </div>
            </div>

        </div>

        <div class="roles-section">
            <h3>ROLES</h3>
            <div class="role-tags">
                <span onmouseenter="playRandomNote()">Web Designer</span>
                <span onmouseenter="playRandomNote()">Graphic Designer</span>
                <span onmouseenter="playRandomNote()">Video Editor</span>
                <span onmouseenter="playRandomNote()">Social Media Manager</span>
            </div>
        </div>

        <hr class="work-divider">

        <div class="projects-section">
            <h3>SELECTED WORKS</h3>

            <div class="work-grid">

                <div class="work-card">
                    <div class="work-thumb">
                        <img src="assets/photos/web1.JPG" alt="Sales Page">
                    </div>
                    <div class="work-body">
                        <h4>Website Sales Page</h4>
                        <p>
                            Created a conversion-focused sales page with strategic flow, optimized visuals, and compelling CTAs to increase leads and drive results.
                        </p>

                        <div class="work-tags">
                            <span>Web Design</span>
                            <span>HTML / CSS</span>
                            <span>GHL</span>
                            <span>Front End Development</span>
                            <span>Conversion UI</span>
                        </div>

                        <a href="https://crm.aiforbusiness.com/v2/preview/3cgkYzpnQHQcm1b4L8EN?notrack=true"
                           target="_blank"
                           class="work-btn">
                            View Live Website →
                        </a>
                    </div>
                </div>

                <div class="work-card">
                    <div class="work-thumb">
                        <img src="assets/photos/smmprojs.png" alt="Social Media Portfolio">
                    </div>
                    <div class="work-body">
                        <h4>Social Media Portfolio</h4>
                        <p>
                            Revamped the brand’s social media through cohesive visual redesign, targeted messaging, and strategic content scheduling—resulting in increased engagement and stronger brand consistency within the first content cycle.
                        </p>

                        <div class="work-tags">
                            <span>Social Media</span>
                            <span>Canva</span>
                            <span>Content Strategy</span>
                        </div>

                        <a href="https://drive.google.com/drive/folders/1UQmPUQmhh6ryxEHsQqQ-sCqRyL0mOJRb"
                           target="_blank"
                           class="work-btn">
                            View Portfolio →
                        </a>
                    </div>
                </div>

                <div class="work-card">
                    <div class="work-thumb">
                        <img src="assets/photos/bgi.png" alt="Brand Guide">
                    </div>
                    <div class="work-body">
                        <h4>Brand Guide</h4>
                        <p>
                            Complete brand identity system including typography, colors, and logo usage.
                        </p>

                        <div class="work-tags">
                            <span>Branding</span>
                            <span>Visual Identity</span>
                            <span>Design System</span>
                        </div>

                        <a href="https://drive.google.com/drive/folders/1XquI1Jr0Z-Y3qYAUfj_XzoyDyz5Jzeqy"
                           target="_blank"
                           class="work-btn">
                            View Brand Guide →
                        </a>
                    </div>
                </div>

            </div>
        </div>
    `;
}
/* ==================================================
   RESUME
================================================== */
function getResumeContent() {
    return `
        <div class="resume-wrapper">

            <div class="resume-actions">
                <a href="assets/resume/shaynacv.pdf" 
                   target="_blank"
                   class="resume-download"
                   onclick="playClick()">
                   download resume
                </a>
            </div>

           <div class="resume-viewer">
    <iframe src="assets/resume/shaynacv.pdf"></iframe>
</div>

        </div>
    `;
}
/* ==================================================
   FAQ 'S CONTENT SECTION 
================================================== */
function toggleFAQ(element) {
    playClick();

    const item = element.parentElement;
    item.classList.toggle("active");
}

function getFAQContent() {
    return `
        <div class="faq-wrapper">

            ${createFAQItem(
        "What software do you use?",
        "I use Canva, Adobe Photoshop, CapCut, DaVinci Resolve, Visual Studio Code, WordPress, GoHighLevel, and other creative & web tools depending on project needs."
    )}

            ${createFAQItem(
        "Are your commissions open?",
        "Yes! I’m currently accepting freelance projects for web design, branding, content creation, and social media management."
    )}

            ${createFAQItem(
        "What’s your setup?",
        "I work with a performance-optimized workstation setup designed for smooth design, editing, and development workflows."
    )}

            ${createFAQItem(
        "What is your design/development process?",
        "My design and development process begins with understanding your goals and vision, followed by research and planning, then creating the design or website, incorporating revisions based on your feedback, and finally delivering a polished, high-quality result."
    )}

            ${createFAQItem(
        "How do you prioritize tasks and manage multiple projects?",
        "I handle task prioritization by reviewing deadlines and project urgency, organizing everything into clear workflows, and using project management tools such as Trello, Google Spreadsheets, and Monday.com to monitor progress and ensure timely delivery."
    )}

            ${createFAQItem(
        "Can you match my brand’s style and identity?",
        "Absolutely! I carefully study your brand’s colors, fonts, voice, and overall aesthetic to make sure all content I create stays consistent with your identity."
    )}
    ${createFAQItem(
        "Do you create Reels or short-form videos?",
        "Yes! I create scroll-stopping Reels that align with your brand while using trends, strong hooks, and engaging edits to capture attention."
    )}

        </div>
    `;
}


function createFAQItem(question, answer) {
    return `
        <div class="faq-item">
            <div class="faq-question" onclick="toggleFAQ(this)">
                <span>${question}</span>
                <span class="faq-icon">⌄</span>
            </div>
            <div class="faq-answer">
                <p>${answer}</p>
            </div>
        </div>
    `;
}
/* ==================================================
   LINKS CONTENT
================================================== */
function getLinksContent() {
    return `
        <div class="links-grid">

            ${createLinkItem("Twitter", "https://x.com/imyassyg", twitterIcon())}
            ${createLinkItem("Instagram", "https://instagram.com/imyassyg", instagramIcon())}
            ${createLinkItem("LinkedIn", "https://www.linkedin.com/in/shaynagolesx/", linkedinIcon())}
            ${createLinkItem("OnlineJobs.ph", "https://v2.onlinejobs.ph/jobseekers/info/287364", onlineJobsIcon())}
            ${createLinkItem("Discord", "https://discord.com", discordIcon())}
            ${createLinkItem("Facebook", "https://www.facebook.com/shaynjasx/", facebookIcon())}
            ${createLinkItem("YouTube", "https://www.youtube.com/@yassymazing", youtubeIcon())}
            ${createLinkItem("TikTok", "https://www.tiktok.com/@imyassyg", tiktokIcon())}

        </div>

        <div class="links-note">
            Clicking any link will open in a new tab.
        </div>
    `;
}

function createLinkItem(label, url, icon) {
    return `
        <a href="${url}" target="_blank" class="link-item" onclick="playClick()">
            <div class="link-icon">
                ${icon}
            </div>
            <span>${label.toLowerCase()}</span>
        </a>
    `;
}
function twitterIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <path d="M22 5.9c-.8.4-1.6.6-2.4.7.9-.5 1.5-1.3 1.8-2.2-.8.5-1.7.9-2.7 1.1a4.2 4.2 0 0 0-7.3 3v1A12 12 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.5 8.5 0 0 1 2 19.5 12 12 0 0 0 8.3 21c7.5 0 11.6-6.2 11.6-11.6v-.5c.8-.6 1.5-1.2 2.1-2z"/>
    </svg>`;
}

function instagramIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17" cy="7" r="1.2"/>
    </svg>`;
}

function linkedinIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <rect x="7" y="10" width="2" height="7"/>
        <rect x="11" y="10" width="2" height="7"/>
        <circle cx="8" cy="7" r="1"/>
    </svg>`;
}

function onlineJobsIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <rect x="3" y="6" width="18" height="12" rx="2"/>
        <path d="M8 6V4h8v2"/>
    </svg>`;
}

function discordIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <path d="M4 5c4-2 12-2 16 0v12c-4 2-12 2-16 0z"/>
        <circle cx="9" cy="12" r="1.5"/>
        <circle cx="15" cy="12" r="1.5"/>
    </svg>`;
}

function facebookIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <path d="M14 9h3V6h-3c-2 0-3 1-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1z"/>
    </svg>`;
}

function youtubeIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <rect x="3" y="6" width="18" height="12" rx="3"/>
        <polygon points="10,9 16,12 10,15"/>
    </svg>`;
}

function tiktokIcon() {
    return `
    <svg viewBox="0 0 24 24">
        <path d="M14 4v10a3 3 0 1 1-2-2.8V6c1.5 1.5 3 2 5 2V6c-1.2 0-2.2-.5-3-2z"/>
    </svg>`;
}
/* ==================================================
   CONTACT
================================================== */
function getContactContent() {
    return `
        <div class="contact-wrapper">

            <h2 class="contact-title">let's work together ✨</h2>

            <p class="contact-sub">
                The easiest way to reach me is through email.
                For project inquiries, collaborations, or long-term partnerships,
                feel free to send a message or book a discovery call below.
            </p>

            <div class="contact-image">
                <img src="assets/photos/catcute.png" alt="contact illustration">
            </div>

            <p class="contact-email-text">
                email me at:
               <span class="contact-email" onclick="copyEmail()">
    shayna.goles31@gmail.com
</span>

            </p>

            <p class="contact-alt">
                or choose your preferred option below.
            </p>

            <div class="contact-buttons">
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shayna.goles31@gmail.com"
                   target="_blank"
                   class="contact-btn"
                   onclick="playClick()">
                   Send me an email!
                </a>

                <a href="https://calendly.com/shayna-goles31/discovery-call"
                   target="_blank"
                   class="contact-btn secondary-btn"
                   onclick="playClick()">
                   book a discovery call
                </a>
            </div>

        </div>
    `;
}

function copyEmail() {
    const email = "shayna.goles31@gmail.com";

    navigator.clipboard.writeText(email).then(() => {

        const el = document.querySelector(".contact-email");
        const original = el.textContent;

        el.textContent = "copied! ✨";

        setTimeout(() => {
            el.textContent = original;
        }, 1500);

    }).catch(() => {
        alert("copy failed 😿");
    });
}

/* ==================================================
   WINDOW SYSTEM
================================================== */

function openWindow(title) {
    playClick();

    let content = "";

    if (title === "About") content = getAboutContent();
    if (title === "Work") content = getWorkContent();
    if (title === "Resume") content = getResumeContent();
    if (title === "FAQ") {


        content = getFAQContent();
    }
    if (title === "Links") content = getLinksContent();
    if (title === "Contact") content = getContactContent();

    createWindow(title, content);
   // make resume window bigger
   
    if (title === "Resume") {
        win.classList.add("resume-window");
    }

    if (title === "About") loadDiscordAvatar();
}

function createWindow(title, content) {
    const win = document.createElement("div");
    win.className = "popup";

    win.style.top = Math.random() * 150 + 60 + "px";
    win.style.left = Math.random() * 200 + 100 + "px";
    win.style.zIndex = zIndexCounter++;

    win.innerHTML = `
        <div class="popup-header">
            <span>${title.toLowerCase()}</span>
            <span onclick="playClick(); this.parentElement.parentElement.remove()">[x]</span>
        </div>
        <div class="popup-body">
            ${content}
        </div>
    `;

    document.body.appendChild(win);
    makeDraggable(win);
}


/* ==================================================
   DRAG SYSTEM
================================================== */

function makeDraggable(el) {
    if (window.innerWidth <= 768) return;
    const header = el.querySelector(".popup-header");

    let offsetX = 0;
    let offsetY = 0;
    let isDragging = false;

    header.onmousedown = function (e) {
        isDragging = true;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
    };

    document.onmouseup = function () {
        isDragging = false;
    };

    document.onmousemove = function (e) {
        if (!isDragging) return;

        el.style.left = e.clientX - offsetX + "px";
        el.style.top = e.clientY - offsetY + "px";
    };

}
/* ==================================================
  intro 
================================================== */
window.addEventListener("load", () => {

    const startBtn = document.getElementById("startBootBtn");
    const progress = document.getElementById("bootProgress");
    const bootScreen = document.getElementById("bootScreen");
    const bootBar = document.querySelector(".boot-bar");
    const bootSound = document.getElementById("bootSound");

    let progressValue = 0;

    startBtn.addEventListener("click", () => {

        startBtn.style.display = "none";
        bootBar.classList.remove("hidden");

        // play boot sound
        bootSound.currentTime = 0;
        bootSound.play().catch(() => { });

        animateBoot();
    });

    function animateBoot() {
        progressValue += Math.random() * 3;

        if (progressValue > 100) progressValue = 100;

        progress.style.width = progressValue + "%";

        if (progressValue < 100) {
            requestAnimationFrame(animateBoot);
        } else {
            setTimeout(() => {
                bootScreen.style.transition = "opacity .6s ease";
                bootScreen.style.opacity = "0";
                showDesktop();

                setTimeout(() => {
                    bootScreen.remove();
                }, 600);

            }, 400);
        }
    }

    function showDesktop() {

        const elements = document.querySelectorAll(
            ".window, .controls, .footer, .cat-invite, .theme-toggle, .volume-toggle"
        );

        elements.forEach(el => {
            el.style.opacity = "1";
            el.style.pointerEvents = "auto";
        });
    }

});
/* ==================================================
   DISABLE RIGHT CLICK 
================================================== */

document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});
document.addEventListener("keydown", function (e) {
    if (
        (e.ctrlKey && e.key === "c") ||
        (e.ctrlKey && e.key === "u") ||
        (e.ctrlKey && e.key === "s") ||
        (e.key === "F12")
    ) {
        e.preventDefault();
    }
});
