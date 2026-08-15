/* =========================================================
   NEXUS AI — CHAT ENGINE

   Features:
   - Chat
   - Markdown
   - Chat History
   - Settings
   - Help
   - Logged-in User
   - Profile Menu
   - Logout
   - Gmail UI
   - Theme
   - Personalization
   - Auto Scroll
   - Compact Mode
   - Animations
   - Robust Help System
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       API CONFIGURATION
    ========================================================= */

    const API_URL = "http://127.0.0.1:5000/api/chat";


    /* =========================================================
       ELEMENTS
    ========================================================= */

    const themeToggle =
        document.getElementById("themeToggle");

    const profileButton =
        document.getElementById("profileButton");

    const profileMenu =
        document.getElementById("profileMenu");

    const profileMenuAvatar =
        document.getElementById("profileMenuAvatar");

    const profileMenuName =
        document.getElementById("profileMenuName");

    const profileMenuEmail =
        document.getElementById("profileMenuEmail");

    const profileMenuProfile =
        document.getElementById("profileMenuProfile");

    const profileMenuLogout =
        document.getElementById("profileMenuLogout");

    const userEmailElement =
        document.getElementById("userEmail");

    const suggestionCards =
        document.querySelectorAll(".suggestion-card");

    const chatInput =
        document.querySelector(".input-wrapper input");

    const sendButton =
        document.querySelector(".send-btn");

    const messages =
        document.querySelector(".messages");

    const welcome =
        document.querySelector(".welcome");

    const newChatButton =
        document.querySelector(".new-chat-btn");

    const chatHistoryList =
        document.getElementById("chatHistoryList");

    const chatSection =
        document.querySelector(".chat-section");


    /* =========================================================
       LOGGED-IN USER
    ========================================================= */

    let nexusUser = null;


    /* =========================================================
       LOAD LOGGED-IN USER
    ========================================================= */

    function loadLoggedInUser() {

        try {

            const savedUser =
                localStorage.getItem("nexusUser");

            if (!savedUser) {

                console.warn(
                    "No logged-in user found."
                );

                updateProfileUI();

                return;
            }

            nexusUser =
                JSON.parse(savedUser);

            console.log(
                "Logged-in user:",
                nexusUser
            );

            updateProfileUI();

        } catch (error) {

            console.error(
                "Could not load logged-in user:",
                error
            );

            nexusUser = null;

            updateProfileUI();
        }
    }


    /* =========================================================
       GET USER INITIAL
    ========================================================= */

    function getUserInitial() {

        const name =
            nexusUser?.name?.trim();

        const email =
            nexusUser?.email?.trim();


        if (name) {

            return name
                .charAt(0)
                .toUpperCase();
        }


        if (email) {

            return email
                .charAt(0)
                .toUpperCase();
        }


        return "S";
    }


    /* =========================================================
       UPDATE PROFILE UI
    ========================================================= */

    function updateProfileUI() {

        const initial =
            getUserInitial();

        const name =
            nexusUser?.name?.trim() ||
            "Student";

        const email =
            nexusUser?.email?.trim() ||
            "Not logged in";


        if (profileButton) {

            profileButton.textContent =
                initial;

            profileButton.title =
                nexusUser
                    ? `${name} — ${email}`
                    : "Profile";
        }


        if (profileMenuAvatar) {

            profileMenuAvatar.textContent =
                initial;
        }


        if (profileMenuName) {

            profileMenuName.textContent =
                name;
        }


        if (profileMenuEmail) {

            profileMenuEmail.textContent =
                email;
        }


        if (userEmailElement) {

            userEmailElement.textContent =
                nexusUser?.email ||
                "Not logged in";
        }
    }


    /* =========================================================
       PROFILE MENU OPEN
    ========================================================= */

    function openProfileMenu() {

        if (!profileMenu) {
            return;
        }

        profileMenu.classList.add("active");

        profileMenu.setAttribute(
            "aria-hidden",
            "false"
        );

        profileButton?.setAttribute(
            "aria-expanded",
            "true"
        );
    }


    /* =========================================================
       PROFILE MENU CLOSE
    ========================================================= */

    function closeProfileMenu() {

        if (!profileMenu) {
            return;
        }

        profileMenu.classList.remove("active");

        profileMenu.setAttribute(
            "aria-hidden",
            "true"
        );

        profileButton?.setAttribute(
            "aria-expanded",
            "false"
        );
    }


    /* =========================================================
       PROFILE BUTTON
    ========================================================= */

    profileButton?.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            event.stopPropagation();

            if (
                profileMenu?.classList.contains("active")
            ) {

                closeProfileMenu();

            } else {

                openProfileMenu();
            }
        }
    );


    /* =========================================================
       CLOSE PROFILE WHEN CLICKING OUTSIDE
    ========================================================= */

    document.addEventListener(
        "click",
        (event) => {

            if (!profileMenu) {
                return;
            }

            if (
                !event.target.closest(".profile-wrapper")
            ) {

                closeProfileMenu();
            }
        }
    );


    /* =========================================================
       PROFILE MENU — PROFILE
    ========================================================= */

    profileMenuProfile?.addEventListener(
        "click",
        () => {

            closeProfileMenu();

            if (!nexusUser) {

                alert(
                    "No user is currently logged in."
                );

                return;
            }

            const name =
                nexusUser.name ||
                "Student";

            const email =
                nexusUser.email ||
                "No email";

            alert(
                `Profile\n\nName: ${name}\nEmail: ${email}`
            );
        }
    );


    /* =========================================================
       LOGOUT
    ========================================================= */

    profileMenuLogout?.addEventListener(
        "click",
        () => {

            closeProfileMenu();

            if (!nexusUser) {

                alert(
                    "You are not currently logged in."
                );

                return;
            }

            const confirmed =
                confirm(
                    "Are you sure you want to logout?"
                );

            if (!confirmed) {
                return;
            }

            localStorage.removeItem(
                "nexusUser"
            );

            localStorage.removeItem(
                "nexusLoggedIn"
            );

            nexusUser = null;

            updateProfileUI();

            window.location.href =
                "login.html";
        }
    );


    /* =========================================================
       SETTINGS ELEMENTS
    ========================================================= */

    const settingsButton =
        document.getElementById("settingsButton");

    const settingsPanel =
        document.querySelector(".settings-panel");

    const settingsOverlay =
        document.getElementById("settingsOverlay");

    const settingsClose =
        document.getElementById("settingsClose");

    const themeSelect =
        document.getElementById("themeSelect");

    const responseStyle =
        document.getElementById("responseStyle");

    const personalizationToggle =
        document.getElementById(
            "personalizationToggle"
        );

    const autoScrollToggle =
        document.getElementById(
            "autoScrollToggle"
        );

    const animationToggle =
        document.getElementById(
            "animationToggle"
        );

    const compactModeToggle =
        document.getElementById(
            "compactModeToggle"
        );

    const notificationsToggle =
        document.getElementById(
            "notificationsToggle"
        );

    const gmailNotificationsToggle =
        document.getElementById(
            "gmailNotificationsToggle"
        );

    const languageSelect =
        document.getElementById(
            "languageSelect"
        );

    const saveHistoryToggle =
        document.getElementById(
            "saveHistoryToggle"
        );

    const clearHistoryButton =
        document.getElementById(
            "clearHistoryButton"
        );


    /* =========================================================
       HELP ELEMENTS
    ========================================================= */

    let helpButton =
        document.getElementById("helpButton");

    let helpPanel =
        document.querySelector(".help-panel");

    let helpOverlay =
        document.getElementById("helpOverlay");

    let helpClose =
        document.getElementById("helpClose");


    /* =========================================================
       ROBUST HELP SYSTEM
       
       This section automatically creates the Help overlay
       and Help panel if they don't already exist in HTML.
    ========================================================= */

    function findHelpButton() {

        if (helpButton) {
            return helpButton;
        }

        /*
           Fallback:
           Find a sidebar element whose visible text is "Help".
        */

        const possibleButtons =
            document.querySelectorAll(
                "button, a, li, div"
            );

        for (
            const element of possibleButtons
        ) {

            const text =
                element.textContent
                    ?.trim()
                    .toLowerCase();

            if (
                text === "help" ||
                text === "? help"
            ) {

                helpButton =
                    element;

                break;
            }
        }

        return helpButton;
    }


    function createHelpSystemIfMissing() {

        /*
           -----------------------------------------------------
           CREATE OVERLAY
           -----------------------------------------------------
        */

        if (!helpOverlay) {

            helpOverlay =
                document.createElement("div");

            helpOverlay.id =
                "helpOverlay";

            helpOverlay.setAttribute(
                "aria-hidden",
                "true"
            );

            helpOverlay.innerHTML = `
                <div
                    class="help-panel"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="helpTitle"
                    aria-hidden="true"
                >

                    <div class="help-header">

                        <div>
                            <h2 id="helpTitle">
                                Help & Support
                            </h2>

                            <p>
                                Everything you need to get the most out of Nexus AI.
                            </p>
                        </div>

                        <button
                            type="button"
                            id="helpClose"
                            class="help-close"
                            aria-label="Close Help"
                            title="Close Help"
                        >
                            ×
                        </button>

                    </div>


                    <div class="help-content">

                        <section class="help-section">

                            <div class="help-icon">
                                ✨
                            </div>

                            <div>
                                <h3>
                                    Getting Started
                                </h3>

                                <p>
                                    Type your question into the message box
                                    and press Enter or the send button.
                                    Nexus will generate a response for you.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                💬
                            </div>

                            <div>
                                <h3>
                                    New Chat
                                </h3>

                                <p>
                                    Use the New Chat button to start a fresh
                                    conversation without deleting your previous chats.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                🕘
                            </div>

                            <div>
                                <h3>
                                    Chat History
                                </h3>

                                <p>
                                    Your saved conversations appear in the
                                    Recent Chats section. Click a conversation
                                    to open it again.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                ⚙
                            </div>

                            <div>
                                <h3>
                                    Settings
                                </h3>

                                <p>
                                    Customize the theme, response style,
                                    personalization, animations, compact mode,
                                    language, notifications, and chat history.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                🌙
                            </div>

                            <div>
                                <h3>
                                    Theme
                                </h3>

                                <p>
                                    Switch between Light and Dark mode using
                                    the theme button at the top of the screen
                                    or through Settings.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                👤
                            </div>

                            <div>
                                <h3>
                                    Profile
                                </h3>

                                <p>
                                    Click your profile avatar to view your
                                    account information or log out.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                📧
                            </div>

                            <div>
                                <h3>
                                    Gmail
                                </h3>

                                <p>
                                    The Gmail section lets you connect or
                                    disconnect a Gmail account inside Nexus.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                ⌨
                            </div>

                            <div>
                                <h3>
                                    Keyboard Shortcuts
                                </h3>

                                <p>
                                    Press Enter to send a message.
                                    Press Shift + Enter to create a new line.
                                    Press Escape to close open panels.
                                </p>
                            </div>

                        </section>


                        <section class="help-section">

                            <div class="help-icon">
                                🛠
                            </div>

                            <div>
                                <h3>
                                    Having Problems?
                                </h3>

                                <p>
                                    Make sure the Nexus Flask backend is running
                                    on port 5000. The chat API should be available
                                    at:
                                </p>

                                <code>
                                    http://127.0.0.1:5000/api/chat
                                </code>

                            </div>

                        </section>


                        <div class="help-footer">

                            <strong>
                                Nexus AI
                            </strong>

                            <span>
                                Student Intelligence Platform
                            </span>

                        </div>

                    </div>

                </div>
            `;

            document.body.appendChild(
                helpOverlay
            );

            helpPanel =
                helpOverlay.querySelector(
                    ".help-panel"
                );

            helpClose =
                helpOverlay.querySelector(
                    "#helpClose"
                );
        }


        /*
           -----------------------------------------------------
           ADD FALLBACK STYLES
           -----------------------------------------------------
        */

        if (
            !document.getElementById(
                "nexusHelpStyles"
            )
        ) {

            const style =
                document.createElement("style");

            style.id =
                "nexusHelpStyles";

            style.textContent = `

                #helpOverlay {

                    position: fixed;

                    inset: 0;

                    z-index: 9999;

                    display: flex;

                    justify-content: flex-end;

                    background:
                        rgba(0, 0, 0, 0.58);

                    backdrop-filter:
                        blur(7px);

                    opacity: 0;

                    visibility: hidden;

                    pointer-events: none;

                    transition:
                        opacity 0.25s ease,
                        visibility 0.25s ease;
                }


                #helpOverlay.active {

                    opacity: 1;

                    visibility: visible;

                    pointer-events: auto;
                }


                #helpOverlay .help-panel {

                    width:
                        min(520px, 94vw);

                    height: 100%;

                    overflow-y: auto;

                    background:
                        #0b1020;

                    color:
                        #f5f7ff;

                    border-left:
                        1px solid
                        rgba(255,255,255,0.10);

                    box-shadow:
                        -20px 0 60px
                        rgba(0,0,0,0.35);

                    transform:
                        translateX(100%);

                    transition:
                        transform 0.3s ease;
                }


                #helpOverlay.active .help-panel {

                    transform:
                        translateX(0);
                }


                #helpOverlay .help-header {

                    position: sticky;

                    top: 0;

                    z-index: 2;

                    display: flex;

                    justify-content: space-between;

                    align-items: flex-start;

                    gap: 20px;

                    padding: 26px 28px;

                    background:
                        rgba(11,16,32,0.94);

                    backdrop-filter:
                        blur(12px);

                    border-bottom:
                        1px solid
                        rgba(255,255,255,0.08);
                }


                #helpOverlay .help-header h2 {

                    margin:
                        0 0 6px;

                    font-size:
                        24px;

                    font-weight:
                        700;
                }


                #helpOverlay .help-header p {

                    margin: 0;

                    color:
                        #9ca7c2;

                    font-size:
                        14px;

                    line-height:
                        1.5;
                }


                #helpOverlay .help-close {

                    width:
                        40px;

                    height:
                        40px;

                    flex-shrink: 0;

                    border:
                        1px solid
                        rgba(255,255,255,0.10);

                    border-radius:
                        12px;

                    background:
                        rgba(255,255,255,0.05);

                    color:
                        #ffffff;

                    font-size:
                        26px;

                    line-height:
                        1;

                    cursor:
                        pointer;

                    transition:
                        background 0.2s ease,
                        transform 0.2s ease;
                }


                #helpOverlay .help-close:hover {

                    background:
                        rgba(255,255,255,0.12);

                    transform:
                        scale(1.05);
                }


                #helpOverlay .help-content {

                    padding:
                        22px 28px 30px;
                }


                #helpOverlay .help-section {

                    display:
                        flex;

                    gap:
                        16px;

                    padding:
                        18px 0;

                    border-bottom:
                        1px solid
                        rgba(255,255,255,0.07);
                }


                #helpOverlay .help-section:last-of-type {

                    border-bottom:
                        none;
                }


                #helpOverlay .help-icon {

                    width:
                        42px;

                    height:
                        42px;

                    min-width:
                        42px;

                    display:
                        flex;

                    align-items:
                        center;

                    justify-content:
                        center;

                    border-radius:
                        12px;

                    background:
                        linear-gradient(
                            135deg,
                            #7657ff,
                            #32c7ff
                        );

                    font-size:
                        19px;
                }


                #helpOverlay .help-section h3 {

                    margin:
                        0 0 6px;

                    font-size:
                        16px;
                }


                #helpOverlay .help-section p {

                    margin:
                        0;

                    color:
                        #aeb8cf;

                    font-size:
                        14px;

                    line-height:
                        1.65;
                }


                #helpOverlay .help-section code {

                    display:
                        block;

                    margin-top:
                        10px;

                    padding:
                        10px 12px;

                    overflow-x:
                        auto;

                    border-radius:
                        9px;

                    background:
                        rgba(255,255,255,0.06);

                    color:
                        #8ddcff;

                    font-size:
                        12px;
                }


                #helpOverlay .help-footer {

                    display:
                        flex;

                    flex-direction:
                        column;

                    gap:
                        4px;

                    margin-top:
                        18px;

                    padding:
                        18px;

                    border-radius:
                        14px;

                    background:
                        rgba(118,87,255,0.10);

                    border:
                        1px solid
                        rgba(118,87,255,0.20);

                    text-align:
                        center;
                }


                #helpOverlay .help-footer strong {

                    font-size:
                        15px;
                }


                #helpOverlay .help-footer span {

                    color:
                        #8f9ab4;

                    font-size:
                        12px;
                }


                body.light #helpOverlay {

                    background:
                        rgba(15,23,42,0.35);
                }


                body.light #helpOverlay .help-panel {

                    background:
                        #f8faff;

                    color:
                        #182033;
                }


                body.light #helpOverlay .help-header {

                    background:
                        rgba(248,250,255,0.95);

                    border-bottom:
                        1px solid
                        rgba(0,0,0,0.08);
                }


                body.light #helpOverlay .help-header p {

                    color:
                        #68738a;
                }


                body.light #helpOverlay .help-close {

                    background:
                        rgba(0,0,0,0.05);

                    color:
                        #182033;

                    border-color:
                        rgba(0,0,0,0.08);
                }


                body.light #helpOverlay .help-section {

                    border-bottom-color:
                        rgba(0,0,0,0.08);
                }


                body.light #helpOverlay .help-section p {

                    color:
                        #59657b;
                }


                body.light #helpOverlay .help-section code {

                    background:
                        rgba(0,0,0,0.05);

                    color:
                        #4f46e5;
                }


                @media (max-width: 600px) {

                    #helpOverlay .help-panel {

                        width:
                            100%;
                    }

                    #helpOverlay .help-header {

                        padding:
                            20px;
                    }

                    #helpOverlay .help-content {

                        padding:
                            16px 20px 25px;
                    }
                }

            `;

            document.head.appendChild(
                style
            );
        }


        /*
           -----------------------------------------------------
           REFRESH REFERENCES
           -----------------------------------------------------
        */

        helpButton =
            findHelpButton();

        helpPanel =
            helpOverlay?.querySelector(
                ".help-panel"
            ) || helpPanel;

        helpClose =
            helpOverlay?.querySelector(
                "#helpClose"
            ) || helpClose;
    }


    /*
       Create Help system immediately.
    */

    createHelpSystemIfMissing();


    /* =========================================================
       GMAIL ELEMENTS
    ========================================================= */

    const gmailConnectButton =
        document.getElementById(
            "gmailConnectButton"
        );

    const gmailDisconnectButton =
        document.getElementById(
            "gmailDisconnectButton"
        );

    const gmailAccountStatus =
        document.getElementById(
            "gmailAccountStatus"
        );

    const gmailAccountBox =
        document.getElementById(
            "gmailAccountBox"
        );

    const gmailAccountName =
        document.getElementById(
            "gmailAccountName"
        );

    const gmailAccountEmail =
        document.getElementById(
            "gmailAccountEmail"
        );


    /* =========================================================
       CURRENT CHAT
    ========================================================= */

    let currentChatTitle = null;


    /* =========================================================
       CONVERSATIONS
    ========================================================= */

    let conversations = {};

    try {

        const savedConversations =
            localStorage.getItem(
                "nexusConversations"
            );

        if (savedConversations) {

            const parsed =
                JSON.parse(
                    savedConversations
                );

            if (
                parsed &&
                typeof parsed === "object" &&
                !Array.isArray(parsed)
            ) {

                conversations = parsed;
            }
        }

    } catch (error) {

        console.error(
            "Could not load conversations:",
            error
        );

        conversations = {};
    }


    /* =========================================================
       SETTINGS
    ========================================================= */

    let nexusSettings = {

        theme: "dark",

        responseStyle: "balanced",

        personalization: true,

        autoScroll: true,

        animations: true,

        compactMode: false,

        notifications: true,

        gmailNotifications: false,

        language: "en",

        saveHistory: true
    };


    try {

        const savedSettings =
            localStorage.getItem(
                "nexusSettings"
            );

        if (savedSettings) {

            const parsedSettings =
                JSON.parse(
                    savedSettings
                );

            if (
                parsedSettings &&
                typeof parsedSettings === "object"
            ) {

                nexusSettings = {

                    ...nexusSettings,

                    ...parsedSettings
                };
            }
        }

    } catch (error) {

        console.error(
            "Could not load settings:",
            error
        );
    }


    /* =========================================================
       GMAIL STATE
    ========================================================= */

    let gmailAccount = null;

    try {

        const savedGmail =
            localStorage.getItem(
                "nexusGmailAccount"
            );

        if (savedGmail) {

            gmailAccount =
                JSON.parse(savedGmail) || null;
        }

    } catch (error) {

        console.error(
            "Could not load Gmail account:",
            error
        );

        gmailAccount = null;
    }


    /* =========================================================
       SAVE CONVERSATIONS
    ========================================================= */

    function saveConversations() {

        if (!nexusSettings.saveHistory) {
            return;
        }

        try {

            localStorage.setItem(
                "nexusConversations",
                JSON.stringify(
                    conversations
                )
            );

        } catch (error) {

            console.error(
                "Could not save conversations:",
                error
            );
        }
    }


    /* =========================================================
       SAVE SETTINGS
    ========================================================= */

    function saveSettings() {

        try {

            localStorage.setItem(
                "nexusSettings",
                JSON.stringify(
                    nexusSettings
                )
            );

        } catch (error) {

            console.error(
                "Could not save settings:",
                error
            );
        }
    }


    /* =========================================================
       SCROLL TO BOTTOM
    ========================================================= */

    function scrollToBottom(
        smooth = true
    ) {

        if (!chatSection) {
            return;
        }

        if (!nexusSettings.autoScroll) {
            return;
        }

        requestAnimationFrame(() => {

            chatSection.scrollTo({

                top:
                    chatSection.scrollHeight,

                behavior:
                    smooth
                        ? "smooth"
                        : "auto"
            });

        });
    }


    /* =========================================================
       ESCAPE HTML
    ========================================================= */

    function escapeHTML(text) {

        const div =
            document.createElement("div");

        div.textContent =
            String(text ?? "");

        return div.innerHTML;
    }


    /* =========================================================
       MARKDOWN
    ========================================================= */

    function renderMarkdown(text) {

        if (
            typeof marked ===
            "undefined"
        ) {

            return escapeHTML(
                text
            ).replace(
                /\n/g,
                "<br>"
            );
        }

        try {

            marked.setOptions({

                breaks: true,

                gfm: true
            });

            return marked.parse(
                String(text ?? "")
            );

        } catch (error) {

            console.error(
                "Markdown error:",
                error
            );

            return escapeHTML(
                text
            ).replace(
                /\n/g,
                "<br>"
            );
        }
    }


    /* =========================================================
       THEME ICON
    ========================================================= */

    function updateThemeIcon() {

        if (!themeToggle) {
            return;
        }

        if (
            document.body.classList.contains("light")
        ) {

            themeToggle.textContent =
                "☾";

        } else {

            themeToggle.textContent =
                "☼";
        }
    }


    /* =========================================================
       APPLY THEME
    ========================================================= */

    function applyTheme() {

        if (
            nexusSettings.theme === "light"
        ) {

            document.body.classList.add("light");

        } else {

            document.body.classList.remove("light");
        }

        updateThemeIcon();

        if (themeSelect) {

            themeSelect.value =
                nexusSettings.theme;
        }
    }


    /* =========================================================
       THEME TOGGLE
    ========================================================= */

    themeToggle?.addEventListener(
        "click",
        () => {

            nexusSettings.theme =
                document.body.classList.contains("light")
                    ? "dark"
                    : "light";

            applyTheme();

            saveSettings();
        }
    );


    /* =========================================================
       SUGGESTION CARDS
    ========================================================= */

    suggestionCards.forEach(
        (card) => {

            card.addEventListener(
                "click",
                () => {

                    if (!chatInput) {
                        return;
                    }

                    const strong =
                        card.querySelector("strong");

                    if (!strong) {
                        return;
                    }

                    chatInput.value =
                        strong.textContent.trim();

                    chatInput.focus();
                }
            );
        }
    );


    /* =========================================================
       CREATE CHAT HISTORY ITEM
    ========================================================= */

    function createChatHistoryItem(title) {

        const chatItem =
            document.createElement("li");

        chatItem.className =
            "chat-history-item";

        chatItem.dataset.chatTitle =
            title;

        chatItem.dataset.title =
            title;

        chatItem.setAttribute(
            "role",
            "button"
        );

        chatItem.setAttribute(
            "tabindex",
            "0"
        );

        chatItem.innerHTML = `

            <span class="chat-history-icon">
                ◌
            </span>

            <span class="chat-title"></span>

            <button
                type="button"
                class="delete-chat-btn"
                title="Delete chat"
                aria-label="Delete chat"
            >
                ×
            </button>
        `;

        const titleElement =
            chatItem.querySelector(
                ".chat-title"
            );

        if (titleElement) {

            titleElement.textContent =
                title;
        }

        return chatItem;
    }


    /* =========================================================
       ADD CHAT TO HISTORY
    ========================================================= */

    function addChatToHistory(
        title,
        prepend = true
    ) {

        if (
            !chatHistoryList ||
            !title
        ) {

            return;
        }

        const existing =
            [
                ...chatHistoryList.children
            ].find(
                (item) =>
                    item.dataset.chatTitle === title ||
                    item.dataset.title === title
            );

        if (existing) {

            existing.dataset.chatTitle =
                title;

            existing.dataset.title =
                title;

            return existing;
        }

        const chatItem =
            createChatHistoryItem(title);

        if (prepend) {

            chatHistoryList.prepend(
                chatItem
            );

        } else {

            chatHistoryList.appendChild(
                chatItem
            );
        }

        return chatItem;
    }


    /* =========================================================
       CHAT HISTORY CLICK
    ========================================================= */

    if (chatHistoryList) {

        chatHistoryList.addEventListener(
            "click",
            (event) => {

                const deleteButton =
                    event.target.closest(
                        ".delete-chat-btn"
                    );

                if (deleteButton) {

                    event.preventDefault();

                    event.stopPropagation();

                    const chatItem =
                        deleteButton.closest("li");

                    if (!chatItem) {
                        return;
                    }

                    const title =
                        chatItem.dataset.chatTitle ||
                        chatItem.dataset.title;

                    if (!title) {
                        return;
                    }

                    showDeleteConfirmation(
                        title,
                        chatItem
                    );

                    return;
                }

                const chatItem =
                    event.target.closest("li");

                if (!chatItem) {
                    return;
                }

                const title =
                    chatItem.dataset.chatTitle ||
                    chatItem.dataset.title;

                if (!title) {
                    return;
                }

                openConversation(title);
            }
        );


        chatHistoryList.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key !== "Enter" &&
                    event.key !== " "
                ) {

                    return;
                }

                const chatItem =
                    event.target.closest("li");

                if (!chatItem) {
                    return;
                }

                if (
                    event.target.closest(
                        ".delete-chat-btn"
                    )
                ) {

                    return;
                }

                event.preventDefault();

                const title =
                    chatItem.dataset.chatTitle ||
                    chatItem.dataset.title;

                if (!title) {
                    return;
                }

                openConversation(title);
            }
        );
    }


    /* =========================================================
       DELETE CONFIRMATION
    ========================================================= */

    function showDeleteConfirmation(
        title,
        chatItem
    ) {

        const oldOverlay =
            document.querySelector(
                ".delete-confirm-overlay"
            );

        if (oldOverlay) {
            oldOverlay.remove();
        }

        const overlay =
            document.createElement("div");

        overlay.className =
            "delete-confirm-overlay";

        overlay.innerHTML = `

            <div
                class="delete-confirm-box"
                role="dialog"
                aria-modal="true"
            >

                <h3>
                    Delete chat?
                </h3>

                <p>
                    Are you sure you want to
                    delete this conversation?
                </p>

                <div class="delete-confirm-actions">

                    <button
                        type="button"
                        class="cancel-delete-btn"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        class="confirm-delete-btn"
                    >
                        Delete
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(
            overlay
        );

        const cancelButton =
            overlay.querySelector(
                ".cancel-delete-btn"
            );

        const confirmButton =
            overlay.querySelector(
                ".confirm-delete-btn"
            );

        cancelButton?.addEventListener(
            "click",
            () => {

                overlay.remove();
            }
        );

        confirmButton?.addEventListener(
            "click",
            () => {

                delete conversations[title];

                saveConversations();

                chatItem?.remove();

                if (
                    currentChatTitle === title
                ) {

                    currentChatTitle =
                        null;

                    if (messages) {
                        messages.innerHTML = "";
                    }

                    if (welcome) {
                        welcome.style.display = "";
                    }

                    if (chatInput) {
                        chatInput.value = "";
                    }
                }

                overlay.remove();
            }
        );

        overlay.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === overlay
                ) {

                    overlay.remove();
                }
            }
        );
    }


    /* =========================================================
       LOAD CHAT HISTORY
    ========================================================= */

    function loadChatHistory() {

        if (!chatHistoryList) {
            return;
        }

        chatHistoryList.innerHTML =
            "";

        const titles =
            Object.keys(
                conversations
            ).reverse();

        titles.forEach(
            (title) => {

                addChatToHistory(
                    title,
                    false
                );
            }
        );
    }


    /* =========================================================
       CREATE SAVED MESSAGE
    ========================================================= */

    function createSavedMessage(
        message
    ) {

        const messageElement =
            document.createElement("div");

        messageElement.classList.add(
            "message"
        );

        if (
            message.sender === "user"
        ) {

            messageElement.classList.add(
                "user-message"
            );

            messageElement.textContent =
                message.text;

        } else {

            messageElement.classList.add(
                "nexus-message"
            );

            messageElement.innerHTML =
                renderMarkdown(
                    message.text
                );
        }

        return messageElement;
    }


    /* =========================================================
       OPEN CONVERSATION
    ========================================================= */

    function openConversation(title) {

        if (
            !Object.prototype.hasOwnProperty.call(
                conversations,
                title
            )
        ) {

            return;
        }

        const conversation =
            conversations[title];

        if (!Array.isArray(conversation)) {
            return;
        }

        currentChatTitle =
            title;

        if (messages) {
            messages.innerHTML = "";
        }

        if (welcome) {
            welcome.style.display = "none";
        }

        conversation.forEach(
            (message) => {

                if (!message) {
                    return;
                }

                if (messages) {

                    messages.appendChild(
                        createSavedMessage(
                            message
                        )
                    );
                }
            }
        );

        scrollToBottom(false);

        chatInput?.focus();
    }


    /* =========================================================
       TYPING MESSAGE
    ========================================================= */

    function createTypingMessage() {

        const typingMessage =
            document.createElement("div");

        typingMessage.classList.add(
            "message",
            "nexus-message",
            "typing-message"
        );

        typingMessage.innerHTML = `

            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;

        return typingMessage;
    }


    /* =========================================================
       CREATE CHAT TITLE
    ========================================================= */

    function createChatTitle(text) {

        let title =
            text.length > 45
                ? text.substring(0, 45) + "..."
                : text;

        const originalTitle =
            title;

        let counter = 2;

        while (
            Object.prototype.hasOwnProperty.call(
                conversations,
                title
            )
        ) {

            title =
                `${originalTitle} (${counter})`;

            counter++;
        }

        return title;
    }


    /* =========================================================
       SEND MESSAGE
    ========================================================= */

    async function sendMessage() {

        if (!chatInput) {
            return;
        }

        const text =
            chatInput.value.trim();

        if (!text) {
            return;
        }


        if (
            currentChatTitle === null
        ) {

            currentChatTitle =
                createChatTitle(text);

            conversations[
                currentChatTitle
            ] = [];

            addChatToHistory(
                currentChatTitle,
                true
            );

            saveConversations();
        }


        const chatTitleForRequest =
            currentChatTitle;


        if (
            nexusSettings.saveHistory
        ) {

            if (
                !conversations[
                    chatTitleForRequest
                ]
            ) {

                conversations[
                    chatTitleForRequest
                ] = [];
            }

            conversations[
                chatTitleForRequest
            ].push({

                sender: "user",

                text: text
            });

            saveConversations();
        }


        if (welcome) {

            welcome.style.display =
                "none";
        }


        const userMessage =
            document.createElement("div");

        userMessage.classList.add(
            "message",
            "user-message"
        );

        userMessage.textContent =
            text;

        messages?.appendChild(
            userMessage
        );

        scrollToBottom();


        chatInput.value =
            "";

        chatInput.focus();


        const nexusMessage =
            createTypingMessage();

        messages?.appendChild(
            nexusMessage
        );

        scrollToBottom();


        try {

            console.log(
                "Sending request to:",
                API_URL
            );

            const response =
                await fetch(
                    API_URL,
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            "Accept":
                                "application/json"
                        },

                        body:
                            JSON.stringify({

                                message:
                                    text,

                                response_style:
                                    nexusSettings.responseStyle,

                                language:
                                    nexusSettings.language,

                                personalization:
                                    nexusSettings.personalization,

                                user:
                                    nexusUser

                            })
                    }
                );


            let data = {};

            const contentType =
                response.headers.get(
                    "content-type"
                ) || "";


            if (
                contentType.includes(
                    "application/json"
                )
            ) {

                data =
                    await response.json();

            } else {

                const rawText =
                    await response.text();

                console.error(
                    "Server returned non-JSON:",
                    rawText
                );

                throw new Error(
                    `Server returned HTTP ${response.status}.`
                );
            }


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    data.message ||
                    `Server returned HTTP ${response.status}.`
                );
            }


            const nexusResponse =
                data.response;


            if (
                !nexusResponse ||
                typeof nexusResponse !== "string"
            ) {

                throw new Error(
                    "Nexus returned an empty response."
                );
            }


            nexusMessage.classList.remove(
                "typing-message"
            );

            nexusMessage.innerHTML =
                renderMarkdown(
                    nexusResponse
                );


            if (
                nexusSettings.saveHistory &&
                conversations[
                    chatTitleForRequest
                ]
            ) {

                conversations[
                    chatTitleForRequest
                ].push({

                    sender: "nexus",

                    text: nexusResponse
                });

                saveConversations();
            }

            scrollToBottom();


        } catch (error) {

            console.error(
                "Nexus API Error:",
                error
            );


            nexusMessage.classList.remove(
                "typing-message"
            );

            nexusMessage.classList.add(
                "nexus-error"
            );


            let errorMessage =
                "Unknown connection error.";


            if (
                error instanceof TypeError
            ) {

                errorMessage =
                    "Could not connect to the Flask backend. Make sure your Python server is running on port 5000 and that CORS is enabled.";

            } else if (
                error?.message
            ) {

                errorMessage =
                    error.message;
            }


            nexusMessage.innerHTML = `

                <strong>
                    Sorry, I couldn't connect to Nexus.
                </strong>

                <br><br>

                <span>
                    ${escapeHTML(
                        errorMessage
                    )}
                </span>

                <br><br>

                <small>
                    API endpoint:
                    <code>
                        ${escapeHTML(
                            API_URL
                        )}
                    </code>
                </small>

            `;

            scrollToBottom();
        }
    }


    /* =========================================================
       SEND BUTTON
    ========================================================= */

    sendButton?.addEventListener(
        "click",
        sendMessage
    );


    /* =========================================================
       ENTER KEY
    ========================================================= */

    chatInput?.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {

                event.preventDefault();

                sendMessage();
            }
        }
    );


    /* =========================================================
       NEW CHAT
    ========================================================= */

    function startNewChat() {

        messages?.replaceChildren();

        if (welcome) {

            welcome.style.display =
                "";
        }

        if (chatInput) {

            chatInput.value =
                "";
        }

        currentChatTitle =
            null;

        chatInput?.focus();

        chatSection?.scrollTo({

            top: 0,

            behavior: "auto"
        });
    }


    newChatButton?.addEventListener(
        "click",
        startNewChat
    );


    /* =========================================================
       GMAIL UI
    ========================================================= */

    function updateGmailUI() {

        if (!gmailAccount) {

            if (gmailAccountStatus) {

                gmailAccountStatus.textContent =
                    "Not connected";
            }

            if (gmailAccountBox) {

                gmailAccountBox.hidden =
                    true;
            }

            if (gmailConnectButton) {

                gmailConnectButton.textContent =
                    "Connect Gmail";
            }

            return;
        }


        if (gmailAccountStatus) {

            gmailAccountStatus.textContent =
                "Connected";
        }


        if (gmailAccountBox) {

            gmailAccountBox.hidden =
                false;
        }


        if (gmailAccountName) {

            gmailAccountName.textContent =
                gmailAccount.name ||
                "Gmail User";
        }


        if (gmailAccountEmail) {

            gmailAccountEmail.textContent =
                gmailAccount.email ||
                "";
        }


        if (gmailConnectButton) {

            gmailConnectButton.textContent =
                "Connected";
        }
    }


    /* =========================================================
       CONNECT GMAIL
    ========================================================= */

    gmailConnectButton?.addEventListener(
        "click",
        () => {

            const email =
                prompt(
                    "Enter your Gmail address:"
                );

            if (!email) {
                return;
            }

            const cleanEmail =
                email.trim().toLowerCase();


            if (
                !cleanEmail.endsWith("@gmail.com")
            ) {

                alert(
                    "Please enter a valid Gmail address."
                );

                return;
            }


            gmailAccount = {

                name: "Gmail User",

                email: cleanEmail
            };


            localStorage.setItem(
                "nexusGmailAccount",
                JSON.stringify(
                    gmailAccount
                )
            );


            updateGmailUI();
        }
    );


    /* =========================================================
       DISCONNECT GMAIL
    ========================================================= */

    gmailDisconnectButton?.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Disconnect this Gmail account?"
                );

            if (!confirmed) {
                return;
            }

            gmailAccount =
                null;

            localStorage.removeItem(
                "nexusGmailAccount"
            );

            updateGmailUI();
        }
    );


    /* =========================================================
       APPLY SETTINGS
    ========================================================= */

    function applySettings() {

        applyTheme();


        if (responseStyle) {

            responseStyle.value =
                nexusSettings.responseStyle;
        }


        if (languageSelect) {

            languageSelect.value =
                nexusSettings.language;
        }


        if (personalizationToggle) {

            personalizationToggle.checked =
                nexusSettings.personalization;
        }


        if (autoScrollToggle) {

            autoScrollToggle.checked =
                nexusSettings.autoScroll;
        }


        if (animationToggle) {

            animationToggle.checked =
                nexusSettings.animations;
        }


        if (compactModeToggle) {

            compactModeToggle.checked =
                nexusSettings.compactMode;
        }


        if (notificationsToggle) {

            notificationsToggle.checked =
                nexusSettings.notifications;
        }


        if (gmailNotificationsToggle) {

            gmailNotificationsToggle.checked =
                nexusSettings.gmailNotifications;
        }


        if (saveHistoryToggle) {

            saveHistoryToggle.checked =
                nexusSettings.saveHistory;
        }


        document.body.classList.toggle(
            "no-message-animation",
            !nexusSettings.animations
        );


        document.body.classList.toggle(
            "compact-mode",
            nexusSettings.compactMode
        );
    }


    /* =========================================================
       SETTINGS OPEN
    ========================================================= */

    function openSettings() {

        closeHelp(false);

        applySettings();


        settingsOverlay?.classList.add(
            "active"
        );

        settingsOverlay?.setAttribute(
            "aria-hidden",
            "false"
        );


        settingsPanel?.classList.add(
            "active"
        );

        settingsPanel?.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.style.overflow =
            "hidden";


        setTimeout(
            () => {

                settingsClose?.focus();

            },
            50
        );
    }


    settingsButton?.addEventListener(
        "click",
        openSettings
    );


    /* =========================================================
       SETTINGS CLOSE
    ========================================================= */

    function closeSettings(
        restoreFocus = true
    ) {

        settingsOverlay?.classList.remove(
            "active"
        );

        settingsOverlay?.setAttribute(
            "aria-hidden",
            "true"
        );


        settingsPanel?.classList.remove(
            "active"
        );

        settingsPanel?.setAttribute(
            "aria-hidden",
            "true"
        );


        updateBodyScroll();


        if (
            restoreFocus &&
            settingsButton
        ) {

            setTimeout(
                () => {

                    settingsButton.focus();

                },
                50
            );
        }
    }


    settingsClose?.addEventListener(
        "click",
        () => {

            closeSettings();
        }
    );


    settingsOverlay?.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                settingsOverlay
            ) {

                closeSettings();
            }
        }
    );


    settingsPanel?.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();
        }
    );


    /* =========================================================
       SETTINGS CONTROLS
    ========================================================= */

    themeSelect?.addEventListener(
        "change",
        () => {

            nexusSettings.theme =
                themeSelect.value;

            saveSettings();

            applySettings();
        }
    );


    responseStyle?.addEventListener(
        "change",
        () => {

            nexusSettings.responseStyle =
                responseStyle.value;

            saveSettings();
        }
    );


    personalizationToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.personalization =
                personalizationToggle.checked;

            saveSettings();
        }
    );


    autoScrollToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.autoScroll =
                autoScrollToggle.checked;

            saveSettings();
        }
    );


    animationToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.animations =
                animationToggle.checked;

            saveSettings();

            applySettings();
        }
    );


    compactModeToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.compactMode =
                compactModeToggle.checked;

            saveSettings();

            applySettings();
        }
    );


    notificationsToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.notifications =
                notificationsToggle.checked;

            saveSettings();
        }
    );


    gmailNotificationsToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.gmailNotifications =
                gmailNotificationsToggle.checked;

            saveSettings();
        }
    );


    languageSelect?.addEventListener(
        "change",
        () => {

            nexusSettings.language =
                languageSelect.value;

            saveSettings();
        }
    );


    /* =========================================================
       SAVE HISTORY
    ========================================================= */

    saveHistoryToggle?.addEventListener(
        "change",
        () => {

            nexusSettings.saveHistory =
                saveHistoryToggle.checked;

            saveSettings();


            if (
                !nexusSettings.saveHistory
            ) {

                conversations = {};

                localStorage.removeItem(
                    "nexusConversations"
                );


                if (chatHistoryList) {

                    chatHistoryList.innerHTML =
                        "";
                }


                currentChatTitle =
                    null;
            }
        }
    );


    /* =========================================================
       CLEAR HISTORY
    ========================================================= */

    clearHistoryButton?.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Clear all saved conversations?"
                );

            if (!confirmed) {
                return;
            }


            conversations = {};


            localStorage.removeItem(
                "nexusConversations"
            );


            if (chatHistoryList) {

                chatHistoryList.innerHTML =
                    "";
            }


            if (messages) {

                messages.innerHTML =
                    "";
            }


            if (welcome) {

                welcome.style.display =
                    "";
            }


            currentChatTitle =
                null;


            if (chatInput) {

                chatInput.value =
                    "";
            }


            closeSettings();

            chatInput?.focus();
        }
    );


    /* =========================================================
       HELP
    ========================================================= */

    function openHelp() {

        /*
           Make absolutely sure the Help UI exists.
        */

        createHelpSystemIfMissing();

        closeSettings(false);


        helpOverlay?.classList.add(
            "active"
        );

        helpOverlay?.setAttribute(
            "aria-hidden",
            "false"
        );


        helpPanel?.classList.add(
            "active"
        );

        helpPanel?.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.style.overflow =
            "hidden";


        setTimeout(
            () => {

                helpClose?.focus();

            },
            50
        );


        console.log(
            "Nexus Help opened."
        );
    }


    function closeHelp(
        restoreFocus = true
    ) {

        helpOverlay?.classList.remove(
            "active"
        );

        helpOverlay?.setAttribute(
            "aria-hidden",
            "true"
        );


        helpPanel?.classList.remove(
            "active"
        );

        helpPanel?.setAttribute(
            "aria-hidden",
            "true"
        );


        updateBodyScroll();


        if (
            restoreFocus &&
            helpButton
        ) {

            setTimeout(
                () => {

                    helpButton.focus();

                },
                50
            );
        }
    }


    /*
       Bind Help button.

       This works with:
       <button id="helpButton">Help</button>

       and also attempts to find a Help element
       if the ID wasn't assigned.
    */

    helpButton =
        findHelpButton();


    if (helpButton) {

        helpButton.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                event.stopPropagation();

                openHelp();
            }
        );

        helpButton.setAttribute(
            "aria-haspopup",
            "dialog"
        );

        helpButton.setAttribute(
            "aria-expanded",
            "false"
        );

    } else {

        console.warn(
            "Nexus Help button could not be found."
        );
    }


    /* =========================================================
       HELP CLOSE
    ========================================================= */

    helpClose?.addEventListener(
        "click",
        () => {

            closeHelp();
        }
    );


    /* =========================================================
       HELP OVERLAY CLICK
    ========================================================= */

    helpOverlay?.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                helpOverlay
            ) {

                closeHelp();
            }
        }
    );


    /* =========================================================
       HELP PANEL CLICK
    ========================================================= */

    helpPanel?.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();
        }
    );


    /* =========================================================
       BODY SCROLL
    ========================================================= */

    function updateBodyScroll() {

        const settingsOpen =
            settingsOverlay &&
            settingsOverlay.classList.contains(
                "active"
            );


        const helpOpen =
            helpOverlay &&
            helpOverlay.classList.contains(
                "active"
            );


        if (
            settingsOpen ||
            helpOpen
        ) {

            document.body.style.overflow =
                "hidden";

        } else {

            document.body.style.overflow =
                "";
        }
    }


    /* =========================================================
       ESCAPE KEY
    ========================================================= */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key !== "Escape"
            ) {

                return;
            }


            if (
                profileMenu?.classList.contains(
                    "active"
                )
            ) {

                closeProfileMenu();

                return;
            }


            const deleteOverlay =
                document.querySelector(
                    ".delete-confirm-overlay"
                );


            if (deleteOverlay) {

                deleteOverlay.remove();

                return;
            }


            if (
                settingsOverlay?.classList.contains(
                    "active"
                )
            ) {

                closeSettings();

                return;
            }


            if (
                helpOverlay?.classList.contains(
                    "active"
                )
            ) {

                closeHelp();
            }
        }
    );


    /* =========================================================
       INITIALIZE
    ========================================================= */

    loadLoggedInUser();

    loadChatHistory();

    updateGmailUI();

    applySettings();


    /* =========================================================
       DEBUG
    ========================================================= */

    console.log(
        "================================="
    );

    console.log(
        "Nexus AI initialized successfully."
    );

    console.log(
        "Frontend:",
        "http://127.0.0.1:8080"
    );

    console.log(
        "Backend:",
        "http://127.0.0.1:5000"
    );

    console.log(
        "API:",
        API_URL
    );

    console.log(
        "Logged-in user:",
        nexusUser
    );

    console.log(
        "Saved conversations:",
        conversations
    );

    console.log(
        "Help system:",
        helpButton
            ? "READY"
            : "BUTTON NOT FOUND"
    );

    console.log(
        "================================="
    );

});