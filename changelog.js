/* Course version history — single source of truth.
   Newest entry first. app.js renders the footer version badge, the what's-new box
   and the changelog page, picking `title`/`changes` (Hebrew) or `titleEn`/`changesEn`
   according to the page's <html lang>. */
window.COURSE_CHANGELOG = [
  {
    version: "4.3.0",
    date: "2026-12-01",
    title: "מעבר טכני מלא על פרקים 6–13 מול התיעוד",
    titleEn: "A full technical pass over Lessons 6–13 against the docs",
    changes: [
      "🔒 פרק 9: הפתיח מסביר במדויק מה רץ בלי לשאול בכל מצב הרשאות, כולל טבלה. ובמקום ״כל פעולה דורשת אישור״ — מה המסווג של Auto בודק, ומה קורה כשהוא חוסם",
      "⚠️ תיקון לגרסה 4.1.0: כתבנו שכלל Read על ‎.env לא חוסם cat בטרמינל — זה לא נכון. הכלל חל גם על cat, head, tail ודומיהן. החור האמיתי: תוכנה שפותחת את הקובץ בעצמה, כמו סקריפט Python. הפרק והתרגיל תוקנו",
      "פרק 10: דוגמת הסקירה האוטומטית לא פרסמה דבר ב-PR — הוחלפה בדוגמה מהתיעוד שמפרסמת הערות. גם: structured_output עם --json-schema, ודרישות /install-github-app",
      "פרקים 11–12: דוגמאות ה-SDK תוקנו כך שהסוכן באמת רץ ושהתוצאה נקראת רק בהצלחה — ונבדקו מול חבילות ה-SDK האמיתיות. canUseTool, ‏/goal ועצירת /loop מתוארים במדויק",
      "פרק 7: שרתי MCP שהועברו לארכיון הוחלפו בשרתים מהתיעוד (DBHub, ‏GitHub המרוחק), ואזהרה לא לשים טוקנים ב-.mcp.json",
      "פרק 6: Hook ב-Windows רץ ב-Git Bash כברירת מחדל — הדוגמה משתמשת עכשיו ב-\"shell\": \"powershell\" · נתיב הסקריפט דרך CLAUDE_PROJECT_DIR · מגבלת שמונה החסימות של Stop hook",
      "תיקונים קטנים: צוותי סוכנים יכולים להיווצר בלי שביקשתם כשהתכונה מופעלת · גרסאות מינימום ל-/list-agents ו-/agents · דוגמת editor חסרה בפרק 13 באנגלית · המילון ופרקים 1–2 מעודכנים"
    ],
    changesEn: [
      "🔒 Lesson 9: the opening now explains precisely what runs without asking in each permission mode, with a table. Instead of \"every action needs approval\" — what Auto's classifier reviews, and what happens when it blocks",
      "⚠️ Correction to 4.1.0: we wrote that a Read rule on .env doesn't block cat in the terminal — that's wrong. The rule also applies to cat, head, tail and similar. The real gap: a program that opens the file itself, such as a Python script. The lesson and the exercise are fixed",
      "Lesson 10: the auto-review example never posted anything on the PR — replaced with the example from the docs, which posts comments. Also: structured_output with --json-schema, and the requirements of /install-github-app",
      "Lessons 11–12: the SDK examples are fixed so the agent actually runs and the result is read only on success — and type-checked against the real SDK packages. canUseTool, /goal and stopping /loop are described precisely",
      "Lesson 7: archived MCP servers replaced with the ones in the docs (DBHub, GitHub's remote server), plus a warning not to put tokens in .mcp.json",
      "Lesson 6: on Windows a hook runs in Git Bash by default — the example now uses \"shell\": \"powershell\" · the script path goes through CLAUDE_PROJECT_DIR · the Stop hook's eight-block cap",
      "Small fixes: agent teams can form without being asked while the feature is on · minimum versions for /list-agents and /agents · the editor example missing from English Lesson 13 · the glossary and Lessons 1–2 updated"
    ]
  },
  {
    version: "4.2.2",
    date: "2026-12-01",
    title: "פרק 1 מתאר נכון מתי Claude מבקש אישור",
    titleEn: "Lesson 1 now describes correctly when Claude asks for approval",
    changes: [
      "פרק 1: במקום ״כל פעולה משמעותית דורשת אישור״ — הסבר שזה תלוי במצב ההרשאות (ב-Auto עריכות בתיקיית העבודה עוברות מיד), והמלצה להתחיל ב-Manual כדי לראות כל פעולה",
      "פרק 2: הגרסה המדויקת שבה Auto הפך למצב הפתיחה — 2.1.283, בטרמינל וב-VS Code, אם המצב זמין לחשבון ולמודל"
    ],
    changesEn: [
      "Lesson 1: instead of \"every significant action needs approval\" — an explanation that it depends on the permission mode (in Auto, edits inside the working folder go straight through), and a recommendation to start in Manual so you see every action",
      "Lesson 2: the exact version in which Auto became the starting mode — 2.1.283, in the terminal and VS Code, if the mode is available for your account and model"
    ]
  },
  {
    version: "4.2.1",
    date: "2026-12-01",
    title: "דיוקים בעקבות ביקורת חיצונית",
    titleEn: "Accuracy fixes following an external review",
    changes: [
      "פרק 6: Hooks כבר לא מתוארים כרצים ״במאה אחוז מהמקרים״ — הם רצים בכל פעם כל עוד ההגדרה תקינה ותואמת לאירוע ולכלי",
      "⚠️ פרק 6: אזהרה שסקריפט החסימה לדוגמה הוא הדגמה ולא מנגנון אבטחה מלא — רשימת ביטויים קל לעקוף, ו-Hooks הם שכבה אחת מתוך כמה",
      "פרק 3: בתרגיל השחזור — תזכורת שנקודות השחזור מכסות רק עריכות של Claude, ו-git מכסה הכול",
      "פרק 1: הוסרה שורה כפולה ברשימת הנושאים"
    ],
    changesEn: [
      "Lesson 6: hooks are no longer described as running \"one hundred percent of the time\" — they run every time as long as they are set up correctly and match the event and the tool",
      "⚠️ Lesson 6: a warning that the example blocking script is a demonstration, not a complete security mechanism — a pattern list is easy to get around, and hooks are one layer of several",
      "Lesson 3: in the recovery exercise — a reminder that checkpoints only cover Claude's edits, while git covers everything",
      "Lesson 1: removed a duplicated line from the topic list (Hebrew)"
    ]
  },
  {
    version: "4.2.0",
    date: "2026-12-01",
    title: "שני מסלולים: מתחילים ומתקדם",
    titleEn: "Two tracks: beginner and advanced",
    changes: [
      "🌱 מסלול מתחילים (פרקים 1 עד 5, כשעתיים ורבע): עבודה יומיומית בטוחה עם Claude Code — עומד בפני עצמו, ויש לו תעודת סיום משלו",
      "🚀 מסלול מתקדם (פרקים 6 עד 13): Hooks, ‏MCP, סוכני משנה, אבטחה, CI, ‏Agent SDK וצוותי סוכנים — עם בדיקה עצמית קצרה בראש פרק 6",
      "📊 בעמוד הבית: התקדמות נפרדת לכל מסלול, ובכל פרק — תגית שמראה לאיזה מסלול הוא שייך",
      "🎉 בסוף פרק 5: סיכום המסלול, המלצה לקרוא את סעיפי הסודות והזרקת הפרומפט בפרק האבטחה, והמשך למסלול המתקדם"
    ],
    changesEn: [
      "🌱 Beginner track (Lessons 1–5, about 2¼ hours): confident everyday work with Claude Code — it stands on its own and has its own certificate",
      "🚀 Advanced track (Lessons 6–13): hooks, MCP, subagents, security, CI, the Agent SDK and agent squads — with a short self-check at the top of Lesson 6",
      "📊 On the home page: separate progress for each track, and on every lesson — a tag showing which track it belongs to",
      "🎉 At the end of Lesson 5: a track wrap-up, a pointer to the secrets and prompt-injection sections of the security lesson, and the way into the advanced track"
    ]
  },
  {
    version: "4.1.0",
    date: "2026-12-01",
    title: "קריטריון הצלחה לכל תרגיל, ותיקוני דיוק מול התיעוד",
    titleEn: "A success criterion for every exercise, and accuracy fixes against the docs",
    changes: [
      "🎯 לכל 39 התרגילים נוספה תיבת ״איך יודעים שהצלחתם״ — בדיקה שאתם מריצים בעצמכם (git status, ls, הרצת טסטים, רענון), בלי לסמוך על מה ש-Claude מדווח",
      "🛠️ פרק 6: דוגמאות ה-Hooks תוקנו — הנתיב של הקובץ נקרא מה-JSON שמגיע ב-stdin (tool_input.file_path), כי המשתנה CLAUDE_FILE_PATHS לא קיים. נוסף הסבר על הקלט, על CLAUDE_PROJECT_DIR ועל stop_hook_active, וסקריפט PowerShell ל-Windows",
      "פרק 2: תיאור מדויק של מצב Auto — קריאות ועריכות בתיקיית העבודה עוברות מיד, וכל השאר נבדק במסווג. המסווג הוא שיקול דעת, לא גבול קשיח",
      "פרק 4: קיצור הסולמית להוספת זיכרון הוחלף בבקשה מפורשת ובפקודה /memory",
      "🔒 פרק 9: אזהרה על חור נפוץ — כלל Read על ‎.env לא חוסם cat בטרמינל · תחביר הכללים עודכן ל-Bash(rm -rf *)",
      "פרק 10: עבודה ב-GitHub Actions עם מנוי במקום מפתח API (claude setup-token), ותזכורת להזרקת פרומפט · פרק 5: פקודות ו-Skills התאחדו · פרק 1: תוקנה פקודת npm שהוסרה",
      "📖 בראש כל פרק — קישור לעמוד התיעוד הרשמי של הנושא"
    ],
    changesEn: [
      "🎯 All 39 exercises now have a \"How you know you succeeded\" box — a check you run yourself (git status, ls, running the tests, a refresh) instead of trusting what Claude reports",
      "🛠️ Lesson 6: the hook examples are fixed — the file path is read from the JSON on stdin (tool_input.file_path), because there is no CLAUDE_FILE_PATHS variable. Added an explanation of the input, CLAUDE_PROJECT_DIR and stop_hook_active, plus a PowerShell script for Windows",
      "Lesson 2: an accurate description of Auto mode — reads and edits in the working folder go straight through, everything else is reviewed by the classifier. The classifier is judgement, not a hard boundary",
      "Lesson 4: the hash shortcut for adding memory is replaced by an explicit request and the /memory command",
      "🔒 Lesson 9: a warning about a common hole — a Read rule on .env doesn't block cat in the terminal · rule syntax updated to Bash(rm -rf *)",
      "Lesson 10: running GitHub Actions on a subscription instead of an API key (claude setup-token), plus a prompt-injection reminder · Lesson 5: commands and Skills have merged · Lesson 1: replaced an npm command that no longer exists",
      "📖 At the top of every lesson — a link to the official docs page for the topic"
    ]
  },
  {
    version: "4.0.0",
    date: "2026-11-22",
    title: "מדריך פתרון בעיות, התחלה בדפדפן, ובחירת מודל לעומק",
    titleEn: "A troubleshooting guide, starting in the browser, and choosing a model",
    changes: [
      "🛟 עמוד חדש: כשמשהו לא עובד — התקלות הנפוצות והתיקון לכל אחת, לפי סדר בדיקה. הפקודה לא מזוהה, בעיות התקנה והתחברות, שרת MCP שלא מתחבר, hooks ו-Skills שנכשלים בשקט",
      "🆕 פרק 1: אפשר להתחיל בלי להתקין כלום — Claude Code בדפדפן, ומתי כן כדאי לחזור לטרמינל",
      "🧠 פרק 4: בחירת מודל נכתבה מחדש — לא ״חכם מול טיפש״ אלא כמה המודל חוקר ומאמת, מתי לבחור כל אחד, ואיך משתנה דרך הדיבור עם מודלים חזקים",
      "💰 פרק 4: מה באמת צורך את המכסה (ולמה שיחה ארוכה יקרה משתיים קצרות), מה קורה כשנגמרת, ועבודה בפרויקט גדול ומונורפו",
      "🔒 פרק 9: רשימת הכלים המובנים ומי מהם דורש אישור · סריקת אבטחה של הקוד · ומה בעצם יוצא מהמחשב שלכם",
      "פרק 3: נקודות שחזור ולמה הן לא מחליפות את git · פרק 12: workflows דינמיים ושיחות שמדברות ביניהן · פרק 10: הרצה ב-GitLab"
    ],
    changesEn: [
      "🛟 New page: when something doesn't work — the common problems and the fix for each, as a check order. Command not found, install and login problems, an MCP server that won't connect, hooks and Skills that fail silently",
      "🆕 Lesson 1: you can start with nothing installed — Claude Code in the browser, and when it's worth coming back to the terminal",
      "🧠 Lesson 4: model selection rewritten — not \"smart versus dumb\" but how much a model investigates and verifies, when to pick each one, and how talking to stronger models differs",
      "💰 Lesson 4: what actually consumes your allowance (and why one long session costs more than two short ones), what happens when you run out, and working in a large project or monorepo",
      "🔒 Lesson 9: the built-in tool list and which ones need approval · scanning your code for vulnerabilities · and what actually leaves your machine",
      "Lesson 3: checkpoints and why they don't replace git · Lesson 12: dynamic workflows and sessions that talk to each other · Lesson 10: running in GitLab"
    ]
  },
  {
    version: "3.9.0",
    date: "2026-11-22",
    title: "זיכרון אוטומטי, דיאגרמות, וגיליון הדפסה",
    titleEn: "Auto memory, diagrams, and a print stylesheet",
    changes: [
      "⚠️ פרק 4: Claude כותב לעצמו זיכרון עליכם — והתכונה דולקת כברירת מחדל. הפרק מסביר מה נשמר, איך רואים את זה עם /memory ואיך מכבים. חשוב לדעת שזה קיים",
      "🆕 פרק 4: תיקיית .claude/rules/ לפיצול ההוראות לפי נושא, כולל שדה paths שמצמיד כלל לקבצים מסוימים · AGENTS.md · ייבוא קבצים עם @",
      "🆕 שלוש דיאגרמות: הלולאה הסוכנית (פרק 1), מסלול ה-Hooks (פרק 6) ושלוש תבניות הצוות (פרק 12)",
      "🆕 פקודות: /goal, /btw, /add-dir, /insights, /import, /output-style, /fewer-permission-prompts, /verify, /run והדגל --json-schema",
      "⏱ זמן משוער לכל פרק, מחושב מחדש לפי אורך התוכן בפועל",
      "🖨️ הדפסה נקייה של כל עמוד — במיוחד הצ'יט-שיט · קישור ״דילוג לתוכן״ לנגישות",
      "תוקן באג RTL: הזוהר מאחורי הכותרת בעמוד הבית היה ממורכז בעברית אבל גלש אל מחוץ למסך בעמוד האנגלי"
    ],
    changesEn: [
      "⚠️ Lesson 4: Claude writes memory about you — and the feature is on by default. The lesson covers what it saves, how to see it with /memory and how to turn it off. Worth knowing it exists",
      "🆕 Lesson 4: the .claude/rules/ directory for splitting instructions by topic, including the paths field that ties a rule to specific files · AGENTS.md · importing files with @",
      "🆕 Three diagrams: the agentic loop (Lesson 1), the hooks path (Lesson 6) and the three squad patterns (Lesson 12)",
      "🆕 Commands: /goal, /btw, /add-dir, /insights, /import, /output-style, /fewer-permission-prompts, /verify, /run and the --json-schema flag",
      "⏱ An estimated time for every lesson, recomputed from the actual length of the content",
      "🖨️ Clean printing of every page — the cheat sheet especially · a skip-to-content link for accessibility",
      "Fixed an RTL bug: the glow behind the home page heading was centred in Hebrew but overflowed off-screen on the English page"
    ]
  },
  {
    version: "3.8.0",
    date: "2026-11-22",
    title: "פלאגינים, סנדבוקס, סוכנים במקביל, ובחירת מודל",
    titleEn: "Plugins, the sandbox, parallel agents, and picking a model",
    changes: [
      "🆕 פרק 12: הרצת סוכנים במקביל בלי לכתוב קוד — סוכני רקע, worktrees שמונעים התנגשויות, /batch שמפרק שינוי רחב לעשרות סוכנים, וצוותי סוכנים שמתכתבים ביניהם",
      "🆕 פרק 5: פלאגינים — לארוז Skills, סוכנים, hooks ושרתי MCP לחבילה אחת, ולהתקין חבילות מוכנות מהמרקטפלייס הרשמי",
      "🆕 פרק 9: סנדבוקס שמערכת ההפעלה אוכפת — מגביל לאן פקודה מגיעה אחרי שהיא רצה, ובמצב auto-allow גם מצמצם שאלות אישור בלי להוריד הגנה",
      "🆕 פרק 4: בחירת מודל ורמת מאמץ — הידית שחוסכת הכי הרבה. כולל מיתוס שכדאי להכיר: ״תחשוב טוב״ לא עושה כלום, ultrathink כן",
      "🆕 פרק 11: /loop להרצת פרומפט שוב ושוב, ומשימות מתוזמנות",
      "פרק 3: הכרות עם worktree של git · פרק 2: /code-review עם --fix ו---comment, ו-/security-review"
    ],
    changesEn: [
      "🆕 Lesson 12: running agents in parallel without writing code — background agents, worktrees that prevent collisions, /batch to split a broad change across dozens of agents, and agent teams that message each other",
      "🆕 Lesson 5: plugins — bundle Skills, agents, hooks and MCP servers into one package, and install ready-made ones from the official marketplace",
      "🆕 Lesson 9: an OS-enforced sandbox — it bounds how far a command reaches once it runs, and in auto-allow mode cuts approval prompts without lowering your guard",
      "🆕 Lesson 4: picking a model and an effort level — the lever that saves most. Including a myth worth knowing: \"think hard\" does nothing, ultrathink does",
      "🆕 Lesson 11: /loop to run a prompt repeatedly, and scheduled tasks",
      "Lesson 3: an introduction to git worktrees · Lesson 2: /code-review with --fix and --comment, plus /security-review"
    ]
  },
  {
    version: "3.7.0",
    date: "2026-11-22",
    title: "איפה Claude Code רץ היום, ותיקוני דיוק במצבי הרשאות",
    titleEn: "Where Claude Code runs today, and permission-mode accuracy fixes",
    changes: [
      "🆕 פרק 1: הכלי לא רץ רק בטרמינל — נוספה הבהרה שהוא זמין גם בתוך VS Code ו-JetBrains, כאפליקציית דסקטופ, בדפדפן ללא התקנה, ב-Slack וב-GitHub Actions. כל מה שהקורס מלמד עובד בכולם",
      "תוקן: טבלת מצבי ההרשאות בפרק 2 החמיצה מצב — Don't ask, שדוחה כל מה שלא אושר מראש במקום לשאול. זה המצב של ריצות CI",
      "פרק 9: הבהרה שקובץ ההגדרות של הפרויקט לא יכול לכפות מצב auto או bypass — הערך מתעלם. הגנה מכוונת מפני ריפו זר",
      "עודכן מספר הגרסה בהדגמת ההרצה הראשונה"
    ],
    changesEn: [
      "🆕 Lesson 1: the tool doesn't only run in a terminal — added that it's also available inside VS Code and JetBrains, as a desktop app, in the browser with nothing installed, in Slack and in GitHub Actions. Everything the course teaches works in all of them",
      "Fixed: the permission-mode table in Lesson 2 was missing a mode — Don't ask, which denies anything not pre-approved instead of asking. That's the mode CI runs in",
      "Lesson 9: clarified that a project settings file cannot force auto or bypass mode — the value is ignored. Deliberate protection against an unfamiliar repo",
      "Updated the version number shown in the first-run demo"
    ]
  },
  {
    version: "3.6.0",
    date: "2026-10-20",
    title: "שרתי MCP מרוחקים, בלם עלות, ותיקוני דיוק",
    titleEn: "Remote MCP servers, a cost brake, and accuracy fixes",
    changes: [
      "🆕 פרק 7: חיבור שירותים מרוחקים כמו Notion ו-Sentry בפקודה אחת, בלי להתקין כלום — זו הדרך המומלצת היום לכל שירות ענן",
      "🆕 פרק 10: הדגל --max-budget-usd עוצר ריצה אוטומטית כשהעלות מגיעה לתקרה. יחד עם --max-turns אלו שני הבלמים שכל ריצה מתוזמנת צריכה",
      "תוקן: הפקודה /agents אינה תפריט אינטראקטיבי יותר — פרק 8 והצ'יט-שיט מעודכנים",
      "פרק 6: רשימת אירועי ה-Hooks גדלה מאוד; נוספה הפניה לרשימה המלאה ושלושה אירועים שימושיים נוספים"
    ],
    changesEn: [
      "🆕 Lesson 7: connect remote services like Notion and Sentry in one command, with nothing to install — the recommended way to reach any cloud service today",
      "🆕 Lesson 10: the --max-budget-usd flag stops an automated run once spend hits a ceiling. With --max-turns, these are the two brakes every scheduled run needs",
      "Fixed: /agents is no longer an interactive menu — Lesson 8 and the cheat sheet are updated",
      "Lesson 6: the list of Hook events has grown a lot; added a pointer to the full list and three more useful events"
    ]
  },
  {
    version: "3.5.0",
    date: "2026-10-09",
    title: "עדכון מול התיעוד הרשמי: מצבי הרשאות, התקנה ופקודות חדשות",
    titleEn: "Synced with the current official docs: permission modes, installs, new commands",
    changes: [
      "⚠️ ברירת המחדל של מצבי ההרשאות השתנתה: שיחה בטרמינל מתחילה כיום במצב Auto, שבו מודל נוסף בודק את הפעולות במקומכם. פרקים 2 ו‑9 עודכנו — כולל איך ומתי לעבור ל‑Manual, וטבלת חמשת המצבים המלאה",
      "🆕 שיטות התקנה חדשות בפרק 1: שורת הפקודה של Windows (CMD), Homebrew, WinGet וחבילות לינוקס — במקום ההתקנה דרך npm שאינה בתיעוד הרשמי יותר",
      "🆕 פקודות שנוספו ל-Claude Code ונכנסו לקורס: /rewind לביטול שינויים, /context לראות מה יושב בחלון ההקשר, וגם /plan ו-/usage",
      "הערה חדשה למשתמשי Windows: למה כדאי להתקין גם Git for Windows",
      "תוקן: החיפוש בעמוד הראשי באנגלית לא עבד כלל — עכשיו יש לו אינדקס משלו",
      "עודכן הקישור לתיעוד ה-Agent SDK שעבר כתובת, ותוקנו מספר התרגילים ונוסח בפרק 4"
    ],
    changesEn: [
      "⚠️ The default permission mode has changed: a terminal session now starts in Auto mode, where a second model reviews actions in your place. Lessons 2 and 9 are updated — including how and when to switch to Manual, and the full five-mode table",
      "🆕 New install methods in Lesson 1: Windows Command Prompt (CMD), Homebrew, WinGet and Linux packages — replacing the npm install, which the official docs no longer list",
      "🆕 Commands Claude Code has added, now taught here: /rewind to undo changes, /context to see what's in the context window, plus /plan and /usage",
      "A new note for Windows users on why Git for Windows is worth installing",
      "Fixed: search on the English home page did nothing at all — it now has an index of its own",
      "Updated the Agent SDK docs link to its new address, and corrected the exercise count and some wording in Lesson 4"
    ]
  },
  {
    version: "3.4.0",
    date: "2026-09-17",
    title: "תיבת צור קשר",
    titleEn: "A contact form",
    changes: [
      "✉️ עמוד צור קשר עם טופס פנייה — לליווי, סדנאות, סקירת ארכיטקטורה או שאלה",
      "הפרדה ברורה בין דיווח על תקלה בקורס (ציבורי, דרך GitHub) לבין פנייה אישית"
    ],
    changesEn: [
      "✉️ A contact page with an enquiry form — for guidance, workshops, architecture reviews or questions",
      "A clear split between reporting a course bug (public, via GitHub) and a personal enquiry"
    ]
  },
  {
    version: "3.3.0",
    date: "2026-09-17",
    title: "פרויקט גמר עם ציון, תיקוני מובייל ושיפורי עיצוב",
    titleEn: "A graded capstone, mobile fixes and design polish",
    changes: [
      "🎓 עמוד פרויקט גמר: קריטריוני בדיקה, סוכן־בוחן שנותן ציון ודוח תיקונים, והגשה למשוב",
      "תוקן: כפתורי התפריט נעלמו במובייל בתצוגה אנכית",
      "לחיצה על כל פקודה בצ'יט-שיט מעתיקה אותה — כולל בנייד",
      "תוקן יישור טבלאות ותשובות בוחן בעמודים באנגלית, ומספור התרגילים בפרקים 10–13",
      "סרגל התקדמות קריאה, כפתור חזרה למעלה וליטוש עיצובי"
    ],
    changesEn: [
      "🎓 A capstone page: review criteria, an examiner agent that scores your work, and submission for feedback",
      "Fixed: header buttons disappeared on mobile in portrait orientation",
      "Tap any command in the cheat sheet to copy it — mobile included",
      "Fixed table and quiz alignment on the English pages, and exercise numbering in lessons 10–13",
      "A reading progress bar, a back-to-top button and visual polish"
    ]
  },
  {
    version: "3.2.0",
    date: "2026-08-04",
    title: "הקורס עכשיו גם באנגלית",
    titleEn: "The course is now available in English",
    changes: [
      "🇺🇸 גרסה אנגלית מלאה: כל 13 הפרקים, הצ'יט-שיט, המילון ומדריכי ההקמה",
      "מתג שפה בראש כל עמוד — המעבר שומר על אותו פרק",
      "ההתקדמות משותפת בין השפות: פרק שסומן בעברית מסומן גם באנגלית"
    ],
    changesEn: [
      "🇮🇱 A full Hebrew version alongside the English one: all 13 lessons, the cheat sheet, the glossary and the setup guides",
      "A language switcher at the top of every page — switching keeps you on the same lesson",
      "Progress is shared across languages: a lesson marked in one is marked in the other"
    ]
  },
  {
    version: "3.1.0",
    date: "2026-08-04",
    title: "תעודת סיום, רישיון פתוח ושיפורי חוויה",
    titleEn: "Completion certificate, open license and experience improvements",
    changes: [
      "🎓 תעודת סיום אישית — מסיימים את כל 13 הפרקים ומפיקים תעודה עם השם שלכם",
      "כפתור \"המשיכו מאיפה שעצרתם\" בעמוד הראשי",
      "התוכן שוחרר ברישיון פתוח CC BY-NC-SA 4.0 — מותר לשתף, לתרגם ולהתאים",
      "עמוד 404 ידידותי ובודק קישורים אוטומטי שבועי"
    ],
    changesEn: [
      "🎓 A personal completion certificate — finish all 13 lessons and generate one with your name on it",
      "A \"continue where you left off\" button on the home page",
      "The content was released under the open CC BY-NC-SA 4.0 license — sharing, translating and adapting are allowed",
      "A friendly 404 page and a weekly automated link checker"
    ]
  },
  {
    version: "3.0.0",
    date: "2026-08-03",
    title: "פרק אבטחה חדש ומבנה של 13 פרקים",
    titleEn: "A new security lesson and a 13-lesson structure",
    changes: [
      "פרק 9 חדש: לשלוט במה שמותר — אבטחה בעבודה עם סוכן (allow/deny, סודות, הזרקת פרומפט)",
      "הפרקים הקודמים 9–12 מוספרו מחדש ל-10–13; ההתקדמות השמורה שלכם נשמרת",
      "ניהול גרסאות: מספר גרסה בכל עמוד, עמוד היסטוריה מלא ותיבת \"מה חדש\"",
      "עמוד משוב חדש לדיווח בעיות והצעות"
    ],
    changesEn: [
      "New Lesson 9: controlling what's allowed — agent security (allow/deny, secrets, prompt injection)",
      "Former lessons 9–12 were renumbered to 10–13; your saved progress is preserved",
      "Version management: a version number on every page, a full history page and a \"what's new\" box",
      "A new feedback page for reporting issues and suggestions"
    ]
  },
  {
    version: "2.1.0",
    date: "2026-08-02",
    title: "כלי עזר ולמידה",
    titleEn: "Reference and learning tools",
    changes: [
      "צ'יט-שיט: כל הפקודות בעמוד אחד · מילון מונחים",
      "בוחן עצמי בסוף כל פרק · חיפוש בכל הקורס · הדגמות טרמינל חיות",
      "מדריכי הקמה: הטרמינל מאפס, Git ו-GitHub מאפס",
      "פרויקט תרגול להורדה עם באגים מוטמנים"
    ],
    changesEn: [
      "Cheat sheet: every command on one page · a glossary of terms",
      "A self-check quiz at the end of every lesson · search across the course · live terminal demos",
      "Setup guides: the terminal from scratch, Git and GitHub from scratch",
      "A downloadable practice project with planted bugs"
    ]
  },
  {
    version: "2.0.0",
    date: "2026-08-01",
    title: "צוותי סוכנים",
    titleEn: "Agent squads",
    changes: [
      "שני פרקים חדשים: יצירת צוות סוכנים + צוותים מחמישה עולמות",
      "100 קובצי סוכנים מוכנים להורדה, מקושרים מהטבלאות"
    ],
    changesEn: [
      "Two new lessons: building an agent squad + squads from five industries",
      "100 ready-made agent files, downloadable straight from the tables"
    ]
  },
  {
    version: "1.0.0",
    date: "2026-08-01",
    title: "השקה",
    titleEn: "Launch",
    changes: [
      "עשרת הפרקים הראשונים: מההתקנה ועד ה-Agent SDK",
      "האתר עולה לאוויר ב-GitHub Pages"
    ],
    changesEn: [
      "The first ten lessons: from install to the Agent SDK",
      "The site goes live on GitHub Pages"
    ]
  }
];
