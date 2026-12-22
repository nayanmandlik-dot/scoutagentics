hbspt.forms.create({ target: '#hs-5273506afa',
                      region: "na1",
                      portalId: "46858200",
                      formId: "cff9fb26-c5e0-4dc7-adb4-5802511c4d53",
                      // This embed sits on the dark glass card. It renders inside a
                      // cross-origin iframe, so page CSS cannot reach the fields —
                      // cssRequired is injected into that iframe by HubSpot and is
                      // the only hook for theming it. Same approach as
                      // assessment.html. NOTE: the other two embeds on this page are
                      // inside white modals and deliberately keep HubSpot's defaults.
                      cssRequired: [
                        "body, .hs-form { background: transparent !important; font-family: 'DM Sans', sans-serif !important; }",
                        // HubSpot's own stylesheet caps fields at fieldset{max-width:500px}
                        "form fieldset, form.hs-form fieldset { max-width: 100% !important; width: 100% !important; }",
                        "form fieldset.form-columns-1 .input { margin-right: 0 !important; }",
                        "form fieldset.form-columns-1 .hs-form-field { width: 100% !important; }",
                        ".hs-form-field { margin-bottom: 18px !important; box-sizing: border-box !important; }",
                        ".hs-input:not([type=checkbox]):not([type=radio]) { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; }",
                        "textarea.hs-input { min-height: 110px !important; resize: vertical !important; }",
                        "input[type=checkbox].hs-input, input[type=radio].hs-input { width: auto !important; max-width: none !important; margin-right: 8px !important; }",
                        ".hs_submit .actions { padding: 0 !important; margin: 4px 0 0 !important; }",
                        ".hs-form-field > label, .hs-form-field > label span { color: #e2e8f0 !important; font-size: 14px !important; font-weight: 500 !important; }",
                        ".hs-form-field .hs-field-desc { color: #94a3b8 !important; }",
                        ".hs-input {",
                        "  background: rgba(255, 255, 255, 0.06) !important;",
                        "  border: 1px solid rgba(255, 255, 255, 0.16) !important;",
                        "  border-radius: 10px !important;",
                        "  color: #ffffff !important;",
                        "  padding: 11px 14px !important;",
                        "  box-shadow: none !important;",
                        "}",
                        ".hs-input::placeholder { color: #8fa3b5 !important; }",
                        ".hs-input:focus { border-color: #22d3ee !important; outline: none !important; }",
                        "select.hs-input, select.hs-input option { background-color: #0d2b38 !important; color: #ffffff !important; }",
                        ".hs-form-booleancheckbox-display, .hs-form-checkbox-display, .legal-consent-container, .legal-consent-container p, .hs-richtext, .hs-richtext p { color: #cbd5e1 !important; }",
                        ".legal-consent-container a, .hs-richtext a { color: #22d3ee !important; }",
                        ".hs-button.primary, input[type=submit].hs-button {",
                        "  background: #0C6983 !important;",
                        "  border: none !important;",
                        "  border-radius: 40px !important;",
                        "  color: #ffffff !important;",
                        "  font-weight: 600 !important;",
                        "  padding: 12px 28px !important;",
                        "}",
                        ".hs-button.primary:hover, input[type=submit].hs-button:hover { background: #0e7d9b !important; }",
                        ".hs-error-msg, .hs-error-msgs label { color: #fca5a5 !important; }",
                        ".hs-form-required { color: #fca5a5 !important; }"
                      ].join("\n")
                    });