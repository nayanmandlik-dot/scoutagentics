(function () {
    'use strict';

    var root = document.getElementById('scout-governance-assessment');
    if (!root) return;

    /* ---------- Editable configuration ---------- */

    // Points per answer choice.
    var SCORE_VALUES = { A: 3, B: 2, C: 1 };

    // Overall readiness bands, checked top to bottom (first match wins).
    // Edit min/max to change thresholds; edit label/text to change the copy.
    var LEVELS = [
        {
            key: 'established',
            label: 'Governed & Scaling',
            min: 36,
            max: 45,
            summary: 'Controls are consistent and working in practice.',
            text: 'Your organization has many of the controls needed to operate AI agents responsibly at scale. Your next opportunity is to make governance more continuous\u2014connecting agent behavior, performance, integrity, and business outcomes.'
        },
        {
            key: 'developing',
            label: 'Governance in Progress',
            min: 25,
            max: 35,
            summary: 'Governance has started, but coverage is uneven.',
            text: 'Your organization has started putting AI governance in place, but visibility and controls may vary across teams or agents. As adoption grows, those inconsistencies can create operational and security gaps.'
        },
        {
            key: 'limited',
            label: 'AI Agent Visibility Gap',
            min: 15,
            max: 24,
            summary: 'Adoption may be moving faster than governance.',
            text: 'AI adoption may be moving faster than your governance model. You may not have a complete view of which agents are operating, what they can access, who owns them, or how they behave once deployed. Establishing visibility is the first step toward effective governance.'
        }
    ];

    // The five dimensions shown on the results screen. "questions" are
    // zero-based indexes into QUESTIONS (3 questions each, 3 to 9 points).
    var DIMENSIONS = [
        { label: 'Visibility & Ownership', questions: [0, 1, 2] },
        { label: 'Access & Security', questions: [3, 4, 5] },
        { label: 'Guardrails & Governance', questions: [6, 7, 8] },
        { label: 'Monitoring & Intervention', questions: [9, 10, 11] },
        { label: 'Performance & Accountability', questions: [12, 13, 14] }
    ];

    // Per-dimension bands (score is the sum of that dimension's questions).
    var DIMENSION_LEVELS = [
        { key: 'established', label: 'Established', min: 7, max: 9 },
        { key: 'developing', label: 'Developing', min: 5, max: 6 },
        { key: 'limited', label: 'Limited Visibility', min: 3, max: 4 }
    ];

    var MISSION_CONTROL_URL = '/Solutions/missioncontrol.html';
    var BOOK_DEMO_URL = '/contact-us.html';

    var QUESTIONS = [
        {
            text: "Do you maintain a current inventory of AI agents?",
            answers: {
                A: "Yes — we have a centralized inventory of agents in use and development.",
                B: "Some teams track their agents, but we don’t have one complete view.",
                C: "We’re not sure how many AI agents are currently being used."
            }
        },
        {
            text: "Does every agent have a business and technical owner?",
            answers: {
                A: "Yes — ownership is clearly assigned.",
                B: "For some agents, but not consistently.",
                C: "Ownership is often unclear or undocumented."
            }
        },
        {
            text: "Can you determine what each agent does and what it affects?",
            answers: {
                A: "Yes — we can quickly see its purpose, scope, and connected workflows.",
                B: "Usually, but it requires checking with individual teams or systems.",
                C: "Not reliably — we have limited visibility into what some agents are doing."
            }
        },
        {
            text: "Do you know what data, applications, APIs, and systems agents can access?",
            answers: {
                A: "Yes — agent access is documented and visible.",
                B: "We know most connections, but there are gaps.",
                C: "We don’t have a complete picture of what our agents can access."
            }
        },
        {
            text: "Are agent permissions based on least privilege and reviewed?",
            answers: {
                A: "Yes — permissions are limited and reviewed regularly.",
                B: "We set permissions initially, but don’t consistently review them.",
                C: "Permissions vary by team, and we’re not sure they’re consistently controlled."
            }
        },
        {
            text: "Can you identify unapproved AI tools or Shadow AI?",
            answers: {
                A: "Yes — we have processes to identify and manage unapproved AI use.",
                B: "We have policies, but limited ability to detect unapproved tools.",
                C: "We don’t currently know which unapproved AI tools employees may be using."
            }
        },
        {
            text: "Are policies and guardrails defined?",
            answers: {
                A: "Yes — agents operate within defined and enforceable boundaries.",
                B: "We have general AI policies, but agent-specific guardrails are still developing.",
                C: "We don’t yet have clear operational guardrails for AI agents."
            }
        },
        {
            text: "Is governance consistent across teams?",
            answers: {
                A: "Yes — teams follow a common governance framework.",
                B: "Some standards exist, but implementation varies by team.",
                C: "Each team largely handles AI governance differently."
            }
        },
        {
            text: "Is there an approval/change process before production?",
            answers: {
                A: "Yes — agents and major changes go through a defined review process.",
                B: "Reviews happen, but the process isn’t consistent or fully documented.",
                C: "Teams can deploy or modify agents without a formal governance review."
            }
        },
        {
            text: "Can you monitor agents once they are in production?",
            answers: {
                A: "Yes — we can monitor agent activity and behavior continuously.",
                B: "We have logs and basic monitoring, but limited behavioral visibility.",
                C: "Once an agent is running, we have limited visibility into what it is doing."
            }
        },
        {
            text: "Do you have alerts and escalation paths?",
            answers: {
                A: "Yes — defined alerts and escalation processes cover operational and behavioral issues.",
                B: "We monitor technical failures, but behavioral or policy issues are harder to detect.",
                C: "We largely depend on someone noticing and reporting a problem."
            }
        },
        {
            text: "Can humans intervene when necessary?",
            answers: {
                A: "Yes — intervention procedures and controls are clearly defined.",
                B: "People can intervene, but the process is mostly manual or informal.",
                C: "We don’t have a clearly defined way to stop or override an agent."
            }
        },
        {
            text: "Have you defined KPIs or service expectations?",
            answers: {
                A: "Yes — production agents have measurable KPIs and service expectations.",
                B: "Some important agents have KPIs, but it isn’t standardized.",
                C: "We mostly know whether agents are running, not whether they are performing well."
            }
        },
        {
            text: "Can you measure business outcomes as well as technical performance?",
            answers: {
                A: "Yes — we measure both technical performance and business impact.",
                B: "We track technical metrics, but business value is harder to quantify.",
                C: "We don’t currently have a consistent way to measure agent impact."
            }
        },
        {
            text: "Do you have sufficient history and traceability?",
            answers: {
                A: "Yes — we can trace agent activity and decisions when needed.",
                B: "We retain logs, but reconstructing exactly what happened can be difficult.",
                C: "We would struggle to explain exactly what an agent did after the fact."
            }
        }
    ];

    /* ---------- State ---------- */

    var totalQuestions = QUESTIONS.length;
    var maxScore = totalQuestions * SCORE_VALUES.A;
    var currentIndex = 0;
    var answers = new Array(totalQuestions).fill(null);

    /* ---------- Elements ---------- */

    function $(selector) {
        return root.querySelector(selector);
    }

    var introEl = $('#sga-intro');
    var quizEl = $('#sga-quiz');
    var resultEl = $('#sga-result');
    var introTitle = $('#sga-intro-title');
    var startBtn = $('#sga-start');
    var counterEl = $('#sga-counter');
    var percentEl = $('#sga-percent');
    var progressBar = $('#sga-progressbar');
    var progressFill = $('#sga-progress-fill');
    var questionEl = $('#sga-question');
    var optionsEl = $('#sga-options');
    var prevBtn = $('#sga-prev');
    var nextBtn = $('#sga-next');
    var resultHeading = $('#sga-result-heading');
    var resultLevel = $('#sga-result-level');
    var resultBox = $('#sga-result-box');
    var resultText = $('#sga-result-text');
    var dimensionsEl = $('#sga-dimensions');
    var missionControlLink = $('#sga-mission-control');
    var demoLink = $('#sga-demo');
    var retakeBtn = $('#sga-retake');
    var exitBtn = $('#sga-exit');
    var backBtn = $('#sga-back-overview');
    var exitDialog = $('#sga-exit-dialog');
    var exitYesBtn = $('#sga-exit-yes');
    var exitNoBtn = $('#sga-exit-no');

    /* ---------- Helpers ---------- */

    function showSection(section) {
        introEl.hidden = section !== introEl;
        quizEl.hidden = section !== quizEl;
        resultEl.hidden = section !== resultEl;
    }

    /* ---------- Core functions ---------- */

    function startAssessment() {
        currentIndex = 0;
        showSection(quizEl);
        renderQuestion();
    }

    function renderQuestion() {
        var question = QUESTIONS[currentIndex];
        var saved = answers[currentIndex];

        questionEl.textContent = question.text;
        optionsEl.textContent = '';

        ['A', 'B', 'C'].forEach(function (key) {
            var label = document.createElement('label');
            label.className = 'sga-option';

            var input = document.createElement('input');
            input.type = 'radio';
            input.name = 'sga-answer';
            input.value = key;
            input.checked = saved === key;
            input.addEventListener('change', function () {
                selectAnswer(key);
            });

            var body = document.createElement('span');
            body.className = 'sga-option-body';

            var keyEl = document.createElement('span');
            keyEl.className = 'sga-option-key';
            keyEl.setAttribute('aria-hidden', 'true');
            keyEl.textContent = key;

            var text = document.createElement('span');
            text.className = 'sga-option-text';
            text.textContent = question.answers[key];

            body.appendChild(keyEl);
            body.appendChild(text);
            label.appendChild(input);
            label.appendChild(body);
            optionsEl.appendChild(label);
        });

        prevBtn.disabled = currentIndex === 0;
        nextBtn.textContent = currentIndex === totalQuestions - 1 ? 'View My Results' : 'Next';
        nextBtn.disabled = saved === null;

        updateProgress();
        questionEl.focus();
    }

    function selectAnswer(key) {
        answers[currentIndex] = key;
        nextBtn.disabled = false;
    }

    function updateProgress() {
        var number = currentIndex + 1;
        var percent = Math.round((number / totalQuestions) * 100);

        counterEl.textContent = 'Question ' + number + ' of ' + totalQuestions;
        percentEl.textContent = percent + '% complete';
        progressFill.style.width = percent + '%';
        progressBar.setAttribute('aria-valuenow', String(percent));
        progressBar.setAttribute('aria-valuetext', 'Question ' + number + ' of ' + totalQuestions + ', ' + percent + ' percent complete');
    }

    function nextQuestion() {
        if (answers[currentIndex] === null) return;

        if (currentIndex < totalQuestions - 1) {
            currentIndex += 1;
            renderQuestion();
        } else {
            showResult();
        }
    }

    function previousQuestion() {
        if (currentIndex === 0) return;
        currentIndex -= 1;
        renderQuestion();
    }

    function calculateScore() {
        return answers.reduce(function (total, key) {
            return total + (key ? SCORE_VALUES[key] : 0);
        }, 0);
    }

    function getLevel(score) {
        for (var i = 0; i < LEVELS.length; i++) {
            if (score >= LEVELS[i].min && score <= LEVELS[i].max) return LEVELS[i];
        }
        // Defensive fallback: scores below every band map to the lowest level.
        return LEVELS[LEVELS.length - 1];
    }

    function getBand(bands, score) {
        for (var i = 0; i < bands.length; i++) {
            if (score >= bands[i].min && score <= bands[i].max) return bands[i];
        }
        return bands[bands.length - 1];
    }

    function renderDimensions() {
        dimensionsEl.textContent = '';

        DIMENSIONS.forEach(function (dimension) {
            var score = dimension.questions.reduce(function (total, index) {
                var key = answers[index];
                return total + (key ? SCORE_VALUES[key] : 0);
            }, 0);
            var band = getBand(DIMENSION_LEVELS, score);

            var item = document.createElement('li');
            item.className = 'sga-dimension';
            item.setAttribute('data-level', band.key);

            var name = document.createElement('span');
            name.className = 'sga-dimension-name';
            name.textContent = dimension.label;

            var badge = document.createElement('span');
            badge.className = 'sga-dimension-badge';
            badge.textContent = band.label;

            item.appendChild(name);
            item.appendChild(badge);
            dimensionsEl.appendChild(item);
        });
    }

    function showResult() {
        var score = calculateScore();
        var level = getLevel(score);

        resultLevel.textContent = level.label;
        resultLevel.setAttribute('data-level', level.key);
        resultBox.setAttribute('data-level', level.key);
        resultText.textContent = level.text;
        renderDimensions();
        missionControlLink.href = MISSION_CONTROL_URL;
        demoLink.href = BOOK_DEMO_URL;

        showSection(resultEl);
        resultHeading.focus();
    }

    function resetAssessment() {
        answers = new Array(totalQuestions).fill(null);
        currentIndex = 0;
        optionsEl.textContent = '';
        showSection(introEl);
        introTitle.focus();
    }

    // Builds the "Where will you land?" panel on the intro from LEVELS, so the
    // bands only ever need editing in one place.
    function renderLevelsPanel() {
        var list = $('#sga-levels-list');
        LEVELS.forEach(function (level) {
            var item = document.createElement('li');
            item.className = 'sga-level-item';
            item.setAttribute('data-level', level.key);

            var dot = document.createElement('span');
            dot.className = 'sga-level-dot';
            dot.setAttribute('aria-hidden', 'true');

            var body = document.createElement('span');
            body.className = 'sga-level-body';

            var name = document.createElement('strong');
            name.textContent = level.label;

            var desc = document.createElement('span');
            desc.textContent = level.summary;

            body.appendChild(name);
            body.appendChild(desc);

            var range = document.createElement('span');
            range.className = 'sga-level-range';
            range.textContent = level.min + '\u2013' + level.max + ' pts';

            item.appendChild(dot);
            item.appendChild(body);
            item.appendChild(range);
            list.appendChild(item);
        });
    }

    // Exit asks first, because leaving discards the answers given so far.
    function openExitDialog() {
        if (typeof exitDialog.showModal === 'function') {
            exitDialog.showModal();
        } else {
            exitDialog.setAttribute('open', '');
        }
        exitNoBtn.focus();
    }

    function closeExitDialog() {
        if (typeof exitDialog.close === 'function') {
            exitDialog.close();
        } else {
            exitDialog.removeAttribute('open');
        }
    }

    function confirmExit() {
        closeExitDialog();
        resetAssessment();
    }

    // Retake: clear answers, then jump straight into question 1 (skips the intro).
    function retakeAssessment() {
        resetAssessment();
        startAssessment();
    }

    /* ---------- Wiring ---------- */

    startBtn.addEventListener('click', startAssessment);
    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', previousQuestion);
    retakeBtn.addEventListener('click', retakeAssessment);
    // Leaving mid-way discards answers so a fresh start never shows stale selections.
    exitBtn.addEventListener('click', openExitDialog);
    exitYesBtn.addEventListener('click', confirmExit);
    exitNoBtn.addEventListener('click', closeExitDialog);
    // Clicking the dimmed backdrop (the dialog element itself) also means "continue".
    exitDialog.addEventListener('click', function (event) {
        if (event.target === exitDialog) closeExitDialog();
    });
    backBtn.addEventListener('click', resetAssessment);

    // Static copy that depends on the config above.
    $('#sga-count-label').textContent = totalQuestions + ' Questions';
    $('#sga-levels-label').textContent = LEVELS.length + ' Readiness Levels';
    progressBar.setAttribute('aria-valuemax', '100');
    renderLevelsPanel();

    showSection(introEl);
})();

