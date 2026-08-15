// =====================================================
// CYBERSHIELD SME
// SECURITY RISK ASSESSMENT ENGINE
// =====================================================

const form = document.getElementById("assessmentForm");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");


// =====================================================
// THREAT CONFIGURATION
// =====================================================

const threats = [

    {
        name: "Phishing",
        likelihood: "phishingLikelihood",
        impact: "phishingImpact"
    },

    {
        name: "Ransomware",
        likelihood: "ransomwareLikelihood",
        impact: "ransomwareImpact"
    },

    {
        name: "Insider Threat",
        likelihood: "insiderLikelihood",
        impact: "insiderImpact"
    },

    {
        name: "Weak Passwords",
        likelihood: "passwordLikelihood",
        impact: "passwordImpact"
    },

    {
        name: "Data Breach",
        likelihood: "breachLikelihood",
        impact: "breachImpact"
    }

];


// =====================================================
// UPDATE PROGRESS
// =====================================================

function updateProgress() {

    let completed = 0;

    threats.forEach(threat => {

        const likelihood =
            document.querySelector(
                `[name="${threat.likelihood}"]`
            );

        const impact =
            document.querySelector(
                `[name="${threat.impact}"]`
            );

        if (
            likelihood.value !== "" &&
            impact.value !== ""
        ) {
            completed++;
        }

    });


    const percentage =
        (completed / threats.length) * 100;


    progressFill.style.width =
        percentage + "%";


    progressText.textContent =
        `${completed} / ${threats.length}`;

}


// =====================================================
// LISTEN FOR INPUT CHANGES
// =====================================================

document
    .querySelectorAll(".risk-input")
    .forEach(input => {

        input.addEventListener(
            "change",
            updateProgress
        );

    });


// =====================================================
// CALCULATE RISK LEVEL
// =====================================================

function getRiskLevel(score) {

    if (score <= 5) {

        return "LOW";

    }

    if (score <= 10) {

        return "MODERATE";

    }

    if (score <= 15) {

        return "HIGH";

    }

    return "CRITICAL";

}


// =====================================================
// GET MITIGATION STRATEGIES
// =====================================================

function getMitigationStrategies(riskScores) {

    const strategies = [];


    riskScores.forEach(threat => {

        if (threat.score >= 16) {

            strategies.push({

                threat: threat.name,

                priority: "CRITICAL",

                recommendation:
                    `Immediate action required for ${threat.name}. 
                    Review existing controls and implement 
                    stronger security measures.`

            });

        }

        else if (threat.score >= 11) {

            strategies.push({

                threat: threat.name,

                priority: "HIGH",

                recommendation:
                    `Improve protection against ${threat.name} 
                    through additional security controls 
                    and employee awareness.`

            });

        }

        else if (threat.score >= 6) {

            strategies.push({

                threat: threat.name,

                priority: "MODERATE",

                recommendation:
                    `Monitor ${threat.name} and strengthen 
                    existing security practices.`

            });

        }

    });


    return strategies;

}


// =====================================================
// FORM SUBMISSION
// =====================================================

form.addEventListener("submit", function(event) {

    event.preventDefault();


    // ---------------------------------------------
    // BUSINESS INFORMATION
    // ---------------------------------------------

    const businessType =
        document.getElementById(
            "businessType"
        ).value;


    const employees =
        document.getElementById(
            "employees"
        ).value;


    // ---------------------------------------------
    // CALCULATE THREAT SCORES
    // ---------------------------------------------

    let riskScores = [];

    let totalRisk = 0;


    threats.forEach(threat => {

        const likelihood =
            Number(
                document.querySelector(
                    `[name="${threat.likelihood}"]`
                ).value
            );


        const impact =
            Number(
                document.querySelector(
                    `[name="${threat.impact}"]`
                ).value
            );


        const score =
            likelihood * impact;


        totalRisk += score;


        riskScores.push({

            name: threat.name,

            likelihood: likelihood,

            impact: impact,

            score: score,

            level: getRiskLevel(score)

        });

    });


    // ---------------------------------------------
    // SECURITY CONTROLS
    // ---------------------------------------------

    const selectedControls =
        Array.from(
            document.querySelectorAll(
                'input[name="controls"]:checked'
            )
        ).map(
            checkbox => checkbox.value
        );


    // ---------------------------------------------
    // MAXIMUM POSSIBLE SCORE
    // ---------------------------------------------

    const maximumRisk =
        threats.length * 25;


    // ---------------------------------------------
    // OVERALL RISK
    // ---------------------------------------------

    const riskPercentage =
        Math.round(
            (totalRisk / maximumRisk) * 100
        );


    let overallLevel;


    if (riskPercentage <= 20) {

        overallLevel = "LOW";

    }

    else if (riskPercentage <= 40) {

        overallLevel = "MODERATE";

    }

    else if (riskPercentage <= 60) {

        overallLevel = "HIGH";

    }

    else {

        overallLevel = "CRITICAL";

    }


    // ---------------------------------------------
    // MITIGATION STRATEGIES
    // ---------------------------------------------

    const mitigation =
        getMitigationStrategies(
            riskScores
        );


    // ---------------------------------------------
    // CREATE RESULT OBJECT
    // ---------------------------------------------

    const assessmentResult = {

        business: {

            type: businessType,

            employees: employees

        },

        totalRisk: totalRisk,

        maximumRisk: maximumRisk,

        riskPercentage: riskPercentage,

        overallLevel: overallLevel,

        threats: riskScores,

        controls: selectedControls,

        mitigation: mitigation,

        date: new Date().toLocaleDateString()

    };


    // ---------------------------------------------
    // SAVE RESULT
    // ---------------------------------------------

    localStorage.setItem(

        "cyberShieldResult",

        JSON.stringify(
            assessmentResult
        )

    );


    // ---------------------------------------------
    // GO TO RESULTS PAGE
    // ---------------------------------------------

    window.location.href =
        "results.html";

});