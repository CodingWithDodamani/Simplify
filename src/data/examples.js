// Sample examples for "Try Example" buttons
export const examples = {
    legal: {
        title: "Legal Contract",
        subtitle: "Terms of Service Agreement",
        icon: "scales",
        color: "amber",
        original: `The party of the first part hereby covenants and agrees to indemnify and hold harmless the party of the second part from any and all claims, damages, losses, and expenses, including but not limited to reasonable attorney's fees, arising out of or resulting from the performance of this agreement, provided that such claim, damage, loss, or expense is attributable to bodily injury, sickness, disease, or death, or to injury to or destruction of tangible property, including the loss of use resulting therefrom.`,
        simplified: `We agree to protect you from any legal claims or costs that might arise from our services. This includes covering your lawyer fees if someone sues you because of something we did. This protection applies if someone gets hurt, sick, or if property gets damaged because of our work.`
    },
    academic: {
        title: "Academic Paper",
        subtitle: "Research Study Abstract",
        icon: "book",
        color: "blue",
        original: `The present study examines the multifaceted relationship between socioeconomic determinants and cardiovascular morbidity utilizing a longitudinal cohort methodology encompassing 15,000 participants across diverse demographic strata. Our findings indicate a statistically significant inverse correlation (p<0.001) between educational attainment and the incidence of myocardial infarction, suggesting that targeted interventions addressing educational disparities may yield substantive improvements in population-level cardiovascular outcomes.`,
        simplified: `This study looked at how income and education affect heart disease by following 15,000 people over several years. We found that people with more education are much less likely to have heart attacks. This suggests that improving education access could help reduce heart disease in communities.`
    },
    medical: {
        title: "Medical Report",
        subtitle: "Patient Diagnosis Summary",
        icon: "heart",
        color: "red",
        original: `Patient presents with acute onset of dyspnea accompanied by bilateral lower extremity edema and orthopnea, consistent with decompensated congestive heart failure. Echocardiography reveals reduced ejection fraction of 35% with moderate mitral regurgitation. Recommend initiation of diuretic therapy with close monitoring of renal function and electrolyte levels. Consider cardiology consultation for optimization of guideline-directed medical therapy.`,
        simplified: `The patient has difficulty breathing, swollen legs, and trouble lying flat. These symptoms indicate heart failure that needs treatment. Heart tests show the heart is pumping at only 35% capacity with a leaky valve. We recommend water pills to reduce swelling while monitoring kidney function. A heart specialist should help adjust medications.`
    },
    technical: {
        title: "Technical Manual",
        subtitle: "Software Documentation",
        icon: "cog",
        color: "purple",
        original: `Initialize the API by instantiating the client object with your authentication credentials and configure the webhook endpoints to facilitate asynchronous event-driven architecture. Ensure proper implementation of OAuth 2.0 bearer tokens with appropriate scope declarations. The rate limiting mechanism implements a sliding window algorithm with a threshold of 1000 requests per minute, after which requests will receive HTTP 429 status codes.`,
        simplified: `Start using the API by entering your login details. Set up notifications to receive automatic updates when something happens. Make sure you're using secure login tokens with the right permissions. You can make up to 1000 requests per minute - after that, you'll get an error message asking you to slow down.`
    }
};

// Demo responses for AI simplification
export const demoResponses = {
    levels: {
        1: "Elementary (Grade 3-5)",
        2: "Middle School (Grade 6-8)",
        3: "High School (Grade 9-12)",
        4: "General Adult",
        5: "Professional Summary"
    }
};
