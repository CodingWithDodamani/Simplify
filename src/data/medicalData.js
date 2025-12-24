// Medical Reference Data - Common blood test parameters and normal ranges

export const medicalDatabase = {
    // Complete Blood Count (CBC)
    'hemoglobin': {
        name: 'Hemoglobin',
        aliases: ['hb', 'hgb', 'haemoglobin'],
        unit: 'g/dL',
        ranges: {
            male: { low: 13.5, high: 17.5 },
            female: { low: 12.0, high: 16.0 },
            default: { low: 12.0, high: 17.5 }
        },
        category: 'CBC',
        description: 'Protein in red blood cells that carries oxygen'
    },
    'rbc': {
        name: 'Red Blood Cell Count',
        aliases: ['red blood cells', 'erythrocytes', 'rbc count'],
        unit: 'million/µL',
        ranges: {
            male: { low: 4.5, high: 5.5 },
            female: { low: 4.0, high: 5.0 },
            default: { low: 4.0, high: 5.5 }
        },
        category: 'CBC',
        description: 'Cells that carry oxygen throughout the body'
    },
    'wbc': {
        name: 'White Blood Cell Count',
        aliases: ['white blood cells', 'leukocytes', 'wbc count', 'total wbc'],
        unit: 'cells/µL',
        ranges: {
            default: { low: 4500, high: 11000 }
        },
        category: 'CBC',
        description: 'Cells that fight infection'
    },
    'platelets': {
        name: 'Platelet Count',
        aliases: ['plt', 'thrombocytes', 'platelet count'],
        unit: 'cells/µL',
        ranges: {
            default: { low: 150000, high: 400000 }
        },
        category: 'CBC',
        description: 'Cells that help blood clot'
    },
    'hematocrit': {
        name: 'Hematocrit',
        aliases: ['hct', 'pcv', 'packed cell volume'],
        unit: '%',
        ranges: {
            male: { low: 38.8, high: 50 },
            female: { low: 34.9, high: 44.5 },
            default: { low: 34.9, high: 50 }
        },
        category: 'CBC',
        description: 'Percentage of blood volume made up of red blood cells'
    },
    'mcv': {
        name: 'Mean Corpuscular Volume',
        aliases: ['mean cell volume'],
        unit: 'fL',
        ranges: {
            default: { low: 80, high: 100 }
        },
        category: 'CBC',
        description: 'Average size of red blood cells'
    },
    'mch': {
        name: 'Mean Corpuscular Hemoglobin',
        aliases: ['mean cell hemoglobin'],
        unit: 'pg',
        ranges: {
            default: { low: 27, high: 33 }
        },
        category: 'CBC',
        description: 'Average amount of hemoglobin per red blood cell'
    },
    'mchc': {
        name: 'Mean Corpuscular Hemoglobin Concentration',
        aliases: ['mean cell hemoglobin concentration'],
        unit: 'g/dL',
        ranges: {
            default: { low: 32, high: 36 }
        },
        category: 'CBC',
        description: 'Average concentration of hemoglobin in red blood cells'
    },

    // Lipid Panel
    'cholesterol': {
        name: 'Total Cholesterol',
        aliases: ['total cholesterol', 'tc'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 0, high: 200, borderline: 239 }
        },
        category: 'Lipid Panel',
        description: 'Total amount of cholesterol in blood'
    },
    'ldl': {
        name: 'LDL Cholesterol',
        aliases: ['ldl-c', 'bad cholesterol', 'low density lipoprotein'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 0, high: 100, borderline: 159 }
        },
        category: 'Lipid Panel',
        description: 'Bad cholesterol that can clog arteries'
    },
    'hdl': {
        name: 'HDL Cholesterol',
        aliases: ['hdl-c', 'good cholesterol', 'high density lipoprotein'],
        unit: 'mg/dL',
        ranges: {
            male: { low: 40, high: 999 },
            female: { low: 50, high: 999 },
            default: { low: 40, high: 999 }
        },
        category: 'Lipid Panel',
        description: 'Good cholesterol that helps remove bad cholesterol'
    },
    'triglycerides': {
        name: 'Triglycerides',
        aliases: ['tg', 'trigs'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 0, high: 150, borderline: 199 }
        },
        category: 'Lipid Panel',
        description: 'Type of fat in the blood'
    },

    // Blood Sugar
    'glucose': {
        name: 'Blood Glucose',
        aliases: ['blood sugar', 'fasting glucose', 'fbs', 'fasting blood sugar', 'random blood sugar', 'rbs'],
        unit: 'mg/dL',
        ranges: {
            fasting: { low: 70, high: 100, prediabetes: 125 },
            default: { low: 70, high: 140 }
        },
        category: 'Blood Sugar',
        description: 'Amount of sugar in the blood'
    },
    'hba1c': {
        name: 'HbA1c',
        aliases: ['glycated hemoglobin', 'a1c', 'hemoglobin a1c'],
        unit: '%',
        ranges: {
            default: { low: 4, high: 5.7, prediabetes: 6.4 }
        },
        category: 'Blood Sugar',
        description: 'Average blood sugar over past 2-3 months'
    },

    // Liver Function
    'alt': {
        name: 'ALT (SGPT)',
        aliases: ['sgpt', 'alanine aminotransferase', 'alanine transaminase'],
        unit: 'U/L',
        ranges: {
            male: { low: 0, high: 41 },
            female: { low: 0, high: 33 },
            default: { low: 0, high: 40 }
        },
        category: 'Liver Function',
        description: 'Enzyme found mainly in the liver'
    },
    'ast': {
        name: 'AST (SGOT)',
        aliases: ['sgot', 'aspartate aminotransferase', 'aspartate transaminase'],
        unit: 'U/L',
        ranges: {
            default: { low: 0, high: 40 }
        },
        category: 'Liver Function',
        description: 'Enzyme found in liver and heart'
    },
    'bilirubin': {
        name: 'Total Bilirubin',
        aliases: ['bilirubin total', 'tbil'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 0.1, high: 1.2 }
        },
        category: 'Liver Function',
        description: 'Yellowish substance produced when red blood cells break down'
    },
    'albumin': {
        name: 'Albumin',
        aliases: ['serum albumin'],
        unit: 'g/dL',
        ranges: {
            default: { low: 3.5, high: 5.5 }
        },
        category: 'Liver Function',
        description: 'Protein made by the liver'
    },

    // Kidney Function
    'creatinine': {
        name: 'Creatinine',
        aliases: ['serum creatinine', 'creat'],
        unit: 'mg/dL',
        ranges: {
            male: { low: 0.7, high: 1.3 },
            female: { low: 0.6, high: 1.1 },
            default: { low: 0.6, high: 1.3 }
        },
        category: 'Kidney Function',
        description: 'Waste product filtered by kidneys'
    },
    'bun': {
        name: 'Blood Urea Nitrogen',
        aliases: ['urea', 'urea nitrogen'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 7, high: 20 }
        },
        category: 'Kidney Function',
        description: 'Waste product from protein metabolism'
    },
    'uric_acid': {
        name: 'Uric Acid',
        aliases: ['uric acid level'],
        unit: 'mg/dL',
        ranges: {
            male: { low: 3.4, high: 7.0 },
            female: { low: 2.4, high: 6.0 },
            default: { low: 2.4, high: 7.0 }
        },
        category: 'Kidney Function',
        description: 'Waste product from breakdown of purines'
    },

    // Thyroid
    'tsh': {
        name: 'TSH',
        aliases: ['thyroid stimulating hormone', 'thyrotropin'],
        unit: 'mIU/L',
        ranges: {
            default: { low: 0.4, high: 4.0 }
        },
        category: 'Thyroid',
        description: 'Hormone that controls thyroid function'
    },
    't3': {
        name: 'T3',
        aliases: ['triiodothyronine', 'total t3'],
        unit: 'ng/dL',
        ranges: {
            default: { low: 80, high: 200 }
        },
        category: 'Thyroid',
        description: 'Active thyroid hormone'
    },
    't4': {
        name: 'T4',
        aliases: ['thyroxine', 'total t4'],
        unit: 'µg/dL',
        ranges: {
            default: { low: 5.0, high: 12.0 }
        },
        category: 'Thyroid',
        description: 'Main thyroid hormone'
    },

    // Vitamins & Minerals
    'vitamin_d': {
        name: 'Vitamin D',
        aliases: ['25-hydroxyvitamin d', 'vitamin d3', '25-oh vitamin d'],
        unit: 'ng/mL',
        ranges: {
            default: { low: 30, high: 100 }
        },
        category: 'Vitamins',
        description: 'Essential vitamin for bone health'
    },
    'vitamin_b12': {
        name: 'Vitamin B12',
        aliases: ['cobalamin', 'b12'],
        unit: 'pg/mL',
        ranges: {
            default: { low: 200, high: 900 }
        },
        category: 'Vitamins',
        description: 'Essential vitamin for nerve function'
    },
    'iron': {
        name: 'Serum Iron',
        aliases: ['iron level', 'iron'],
        unit: 'µg/dL',
        ranges: {
            male: { low: 65, high: 175 },
            female: { low: 50, high: 170 },
            default: { low: 50, high: 175 }
        },
        category: 'Minerals',
        description: 'Mineral essential for blood production'
    },
    'ferritin': {
        name: 'Ferritin',
        aliases: ['serum ferritin'],
        unit: 'ng/mL',
        ranges: {
            male: { low: 20, high: 500 },
            female: { low: 20, high: 200 },
            default: { low: 20, high: 500 }
        },
        category: 'Minerals',
        description: 'Protein that stores iron'
    },
    'calcium': {
        name: 'Calcium',
        aliases: ['serum calcium', 'ca'],
        unit: 'mg/dL',
        ranges: {
            default: { low: 8.5, high: 10.5 }
        },
        category: 'Minerals',
        description: 'Mineral essential for bones and muscles'
    }
};

// Status determination
export function getStatus(value, range) {
    if (value < range.low) return 'low';
    if (value > (range.borderline || range.high)) return 'high';
    if (range.borderline && value > range.high) return 'borderline';
    return 'normal';
}

// Status colors and icons
export const statusConfig = {
    normal: {
        color: 'emerald',
        bgColor: 'bg-emerald-100',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
        icon: '✓',
        label: 'Normal'
    },
    low: {
        color: 'amber',
        bgColor: 'bg-amber-100',
        textColor: 'text-amber-700',
        borderColor: 'border-amber-200',
        icon: '↓',
        label: 'Low'
    },
    high: {
        color: 'red',
        bgColor: 'bg-red-100',
        textColor: 'text-red-700',
        borderColor: 'border-red-200',
        icon: '↑',
        label: 'High'
    },
    borderline: {
        color: 'orange',
        bgColor: 'bg-orange-100',
        textColor: 'text-orange-700',
        borderColor: 'border-orange-200',
        icon: '⚠',
        label: 'Borderline'
    }
};

// Plain English explanations for each parameter
export const medicalExplanations = {
    hemoglobin: {
        normal: "Your hemoglobin is in the healthy range. This means your blood can carry oxygen well throughout your body.",
        low: "Your hemoglobin is low, which could indicate anemia. You might feel tired or weak. Common causes include iron deficiency, vitamin deficiency, or blood loss. Consider eating iron-rich foods like spinach and red meat.",
        high: "Your hemoglobin is higher than normal. This could be due to dehydration, living at high altitude, or lung/heart conditions. Stay well hydrated and consult your doctor."
    },
    rbc: {
        normal: "Your red blood cell count is healthy. Your body is producing enough cells to carry oxygen.",
        low: "Your red blood cell count is low. This may cause fatigue and weakness. It could indicate anemia or nutritional deficiencies.",
        high: "Your red blood cell count is elevated. This could be due to dehydration, smoking, or living at high altitude."
    },
    wbc: {
        normal: "Your white blood cell count is normal. Your immune system appears to be functioning well.",
        low: "Your white blood cell count is low. This could make you more susceptible to infections. It might be due to viral infections, autoimmune conditions, or bone marrow issues.",
        high: "Your white blood cell count is elevated. This usually indicates your body is fighting an infection or inflammation. It could also be a response to stress or medication."
    },
    platelets: {
        normal: "Your platelet count is in the healthy range. Your blood should clot normally.",
        low: "Your platelet count is low. This may lead to easy bruising or bleeding. Causes can include viral infections, certain medications, or immune disorders.",
        high: "Your platelet count is elevated. This could increase your risk of blood clots. It may be caused by infection, inflammation, or iron deficiency."
    },
    cholesterol: {
        normal: "Your total cholesterol is in a healthy range. Keep maintaining your current diet and exercise habits!",
        borderline: "Your cholesterol is borderline high. Consider reducing saturated fats and increasing physical activity.",
        high: "Your cholesterol is high, which increases your risk of heart disease. Consider dietary changes, exercise, and discuss with your doctor about treatment options."
    },
    ldl: {
        normal: "Your LDL (bad) cholesterol is at a healthy level. This means less plaque buildup in your arteries.",
        borderline: "Your LDL cholesterol is borderline high. Try reducing fried foods, red meat, and full-fat dairy products.",
        high: "Your LDL cholesterol is high. This can lead to arterial plaque buildup and heart disease. Dietary changes and possibly medication may be needed."
    },
    hdl: {
        normal: "Your HDL (good) cholesterol is at a healthy level. HDL helps remove bad cholesterol from your arteries.",
        low: "Your HDL cholesterol is low. Exercise, quitting smoking, and eating healthy fats can help raise it.",
        high: "Your HDL cholesterol is high, which is generally good! HDL helps protect against heart disease."
    },
    triglycerides: {
        normal: "Your triglyceride level is healthy. Keep up your balanced diet!",
        borderline: "Your triglycerides are slightly elevated. Consider reducing sugar, refined carbs, and alcohol.",
        high: "Your triglycerides are high, which increases heart disease risk. Reduce sugar intake, lose weight if needed, and exercise regularly."
    },
    glucose: {
        normal: "Your blood sugar is in the normal range. Your body is managing glucose well.",
        low: "Your blood sugar is low. You might feel shaky, sweaty, or confused. Eat something with sugar and see if symptoms improve.",
        high: "Your blood sugar is elevated. This could indicate prediabetes or diabetes. Consider reducing sugar and refined carbs, and consult your doctor."
    },
    hba1c: {
        normal: "Your HbA1c is normal, indicating good blood sugar control over the past 2-3 months.",
        borderline: "Your HbA1c is in the prediabetes range. Lifestyle changes now can help prevent diabetes.",
        high: "Your HbA1c indicates diabetes or poor blood sugar control. Work with your doctor on a management plan."
    },
    alt: {
        normal: "Your ALT liver enzyme is normal. Your liver appears to be functioning well.",
        high: "Your ALT is elevated, which could indicate liver stress or damage. Common causes include fatty liver, alcohol, medications, or viral hepatitis."
    },
    ast: {
        normal: "Your AST enzyme level is healthy. Your liver and heart appear to be functioning normally.",
        high: "Your AST is elevated. This could indicate liver or heart issues. Combined with high ALT, it points to liver problems."
    },
    creatinine: {
        normal: "Your creatinine is in the healthy range. Your kidneys are filtering waste properly.",
        low: "Your creatinine is low. This is usually not concerning but could indicate low muscle mass.",
        high: "Your creatinine is elevated. This may indicate your kidneys aren't filtering waste as well as they should. Stay hydrated and consult your doctor."
    },
    bun: {
        normal: "Your BUN level is normal. Your kidneys are processing protein waste effectively.",
        low: "Your BUN is low. This could be due to malnutrition or liver issues.",
        high: "Your BUN is elevated. This could indicate kidney problems, dehydration, or high protein diet."
    },
    tsh: {
        normal: "Your TSH is normal. Your thyroid appears to be functioning properly.",
        low: "Your TSH is low, which could indicate an overactive thyroid (hyperthyroidism). Symptoms may include weight loss, rapid heartbeat, and anxiety.",
        high: "Your TSH is high, which could indicate an underactive thyroid (hypothyroidism). Symptoms may include fatigue, weight gain, and feeling cold."
    },
    vitamin_d: {
        normal: "Your Vitamin D level is healthy. Your bones and immune system are getting what they need.",
        low: "Your Vitamin D is low. This can affect bone health and immunity. Consider more sun exposure, vitamin D-rich foods, or supplements.",
        high: "Your Vitamin D is high. While rare, very high levels can cause health issues. Review your supplement intake."
    },
    vitamin_b12: {
        normal: "Your Vitamin B12 is at a healthy level. Your nerves and blood cells are getting adequate nutrition.",
        low: "Your Vitamin B12 is low. This can cause fatigue, weakness, and nerve problems. Consider B12-rich foods or supplements, especially if you're vegetarian.",
        high: "Your B12 is elevated. This is usually not harmful but might indicate liver issues or high supplement intake."
    },
    iron: {
        normal: "Your iron level is healthy. Your body has enough iron for blood production.",
        low: "Your iron is low. This can lead to anemia and fatigue. Eat iron-rich foods like red meat, beans, and leafy greens.",
        high: "Your iron is elevated. High iron can damage organs over time. Limit iron supplements and red meat intake."
    },
    ferritin: {
        normal: "Your ferritin (iron storage) is at a healthy level.",
        low: "Your ferritin is low, indicating depleted iron stores. You may develop anemia if not addressed.",
        high: "Your ferritin is elevated. This could indicate inflammation, liver disease, or iron overload."
    },
    calcium: {
        normal: "Your calcium level is healthy. Your bones and muscles are getting adequate calcium.",
        low: "Your calcium is low. This can affect bones and muscle function. Consider calcium-rich foods or supplements.",
        high: "Your calcium is elevated. This could indicate parathyroid issues or too much vitamin D."
    }
};

// Generate explanation based on value status
export function getExplanation(key, status) {
    const explanations = medicalExplanations[key];
    if (explanations && explanations[status]) {
        return explanations[status];
    }

    // Generic explanations if specific one not found
    const genericExplanations = {
        normal: "This value is within the normal range, which is a good sign.",
        low: "This value is lower than the normal range. This may require attention depending on other factors.",
        high: "This value is higher than the normal range. Consider discussing this with your doctor.",
        borderline: "This value is borderline. Monitor it and consider lifestyle changes."
    };

    return genericExplanations[status] || "Please consult your doctor for interpretation.";
}
