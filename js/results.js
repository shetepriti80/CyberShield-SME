// =====================================================
// CYBERSHIELD SME
// RESULTS ENGINE
// =====================================================


const storedResult =
    localStorage.getItem(
        "cyberShieldResult"
    );


// =====================================================
// CHECK RESULT
// =====================================================

if (!storedResult) {

    document.querySelector(
        ".results-page"
    ).innerHTML = `

        <div class="no-result">

            <span>// NO MISSION DATA FOUND</span>

            <h1>
                NO RESULTS
            </h1>

            <p>
                Complete a security mission first
                to generate your cybersecurity
                risk report.
            </p>

            <a
                href="assessment.html"
                class="primary-btn">

                ⚡ START MISSION

            </a>

        </div>

    `;

}


// =====================================================
// DISPLAY RESULTS
// =====================================================

else {


    const result =
        JSON.parse(storedResult);


    // -------------------------------------------------
    // OVERALL SCORE
    // -------------------------------------------------

    document.getElementById(
        "riskPercentage"
    ).textContent =
        result.riskPercentage + "%";


    // -------------------------------------------------
    // OVERALL LEVEL
    // -------------------------------------------------

    document.getElementById(
        "overallLevel"
    ).textContent =
        result.overallLevel;


    // -------------------------------------------------
    // BUSINESS INFORMATION
    // -------------------------------------------------

    document.getElementById(
        "businessInfo"
    ).textContent =

        `${result.business.type.toUpperCase()}
        • ${result.business.employees} EMPLOYEES`;


    // -------------------------------------------------
    // DATE
    // -------------------------------------------------

    document.getElementById(
        "assessmentDate"
    ).textContent =

        `SCAN DATE: ${result.date}`;


    // -------------------------------------------------
    // THREAT RESULTS
    // -------------------------------------------------

    const threatContainer =
        document.getElementById(
            "threatResults"
        );


    result.threats.forEach(
        (threat, index) => {


            const percentage =
                (threat.score / 25) * 100;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "result-threat-card";


            card.innerHTML = `

                <div class="result-threat-top">

                    <div>

                        <span>
                            THREAT ${String(index + 1).padStart(2, "0")}
                        </span>

                        <h3>
                            ${threat.name.toUpperCase()}
                        </h3>

                    </div>


                    <strong>
                        ${threat.score}/25
                    </strong>

                </div>


                <div class="risk-bar">

                    <div
                        class="risk-bar-fill"
                        style="width:${percentage}%">

                    </div>

                </div>


                <div class="risk-details">

                    <span>
                        LIKELIHOOD:
                        ${threat.likelihood}/5
                    </span>

                    <span>
                        IMPACT:
                        ${threat.impact}/5
                    </span>

                    <span>
                        LEVEL:
                        ${threat.level}
                    </span>

                </div>

            `;


            threatContainer.appendChild(
                card
            );

        }
    );



    // -------------------------------------------------
    // SECURITY CONTROLS
    // -------------------------------------------------

    const controlsContainer =
        document.getElementById(
            "controlsResults"
        );


    const controlNames = {

        firewall:
            "FIREWALL",

        mfa:
            "MULTI-FACTOR AUTHENTICATION",

        backup:
            "DATA BACKUPS",

        training:
            "EMPLOYEE TRAINING",

        antivirus:
            "ANTIVIRUS / EDR",

        updates:
            "REGULAR UPDATES"

    };


    if (
        result.controls.length === 0
    ) {

        controlsContainer.innerHTML = `

            <div class="control-warning">

                ⚠

                <span>
                    NO SECURITY CONTROLS SELECTED
                </span>

            </div>

        `;

    }

    else {

        result.controls.forEach(
            control => {

                const item =
                    document.createElement(
                        "div"
                    );


                item.className =
                    "control-result-item";


                item.innerHTML = `

                    <span class="control-check">
                        ✓
                    </span>

                    <span>
                        ${controlNames[control]}
                    </span>

                `;


                controlsContainer.appendChild(
                    item
                );

            }
        );

    }



    // -------------------------------------------------
    // MITIGATION STRATEGIES
    // -------------------------------------------------

    const mitigationContainer =
        document.getElementById(
            "mitigationResults"
        );


    if (
        result.mitigation.length === 0
    ) {

        mitigationContainer.innerHTML = `

            <div class="no-mitigation">

                ✓

                <p>
                    No major risk areas detected.
                    Continue monitoring your
                    cybersecurity posture.
                </p>

            </div>

        `;

    }

    else {

        result.mitigation.forEach(
            recommendation => {


                const item =
                    document.createElement(
                        "div"
                    );


                item.className =
                    "mitigation-card";


                item.innerHTML = `

                    <div class="mitigation-number">
                        →
                    </div>

                    <div>

                        <span>
                            ${recommendation.priority}
                            PRIORITY
                        </span>

                        <h3>
                            ${recommendation.threat}
                        </h3>

                        <p>
                            ${recommendation.recommendation}
                        </p>

                    </div>

                `;


                mitigationContainer.appendChild(
                    item
                );

            }
        );

    }

}