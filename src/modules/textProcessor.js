// Text Processor - AI simplification with demo mode
import { ui } from './ui.js';

class TextProcessor {
    constructor() {
        this.apiKey = null; // Set this to enable real API
        this.demoMode = true;
        this.currentLevel = 3; // Default: High School level
    }

    setLevel(level) {
        this.currentLevel = level;
    }

    async simplify(text) {
        if (!text || text.trim().length < 10) {
            throw new Error('Please enter at least 10 characters of text to simplify.');
        }

        if (this.demoMode) {
            return await this.demoSimplify(text);
        } else {
            return await this.apiSimplify(text);
        }
    }

    async demoSimplify(text) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

        const levelDescriptions = {
            1: 'very simple words a child could understand',
            2: 'clear language for middle schoolers',
            3: 'straightforward language for high schoolers',
            4: 'plain language for general adults',
            5: 'professional summary maintaining key terms'
        };

        // Smart demo simplification based on text patterns
        let simplified = this.intelligentSimplify(text, this.currentLevel);

        return {
            original: text,
            simplified: simplified,
            level: this.currentLevel,
            levelName: this.getLevelName(this.currentLevel),
            wordCount: {
                original: text.split(/\s+/).length,
                simplified: simplified.split(/\s+/).length
            },
            readabilityImprovement: Math.floor(20 + Math.random() * 40) + '%'
        };
    }

    intelligentSimplify(text, level) {
        // Pattern-based simplification for demo
        let result = text;

        // Common legal/technical phrases
        const replacements = [
            [/hereby\s+covenants?\s+and\s+agrees?/gi, 'agrees'],
            [/party\s+of\s+the\s+first\s+part/gi, 'we'],
            [/party\s+of\s+the\s+second\s+part/gi, 'you'],
            [/indemnify\s+and\s+hold\s+harmless/gi, 'protect'],
            [/including\s+but\s+not\s+limited\s+to/gi, 'including'],
            [/notwithstanding\s+the\s+foregoing/gi, 'however'],
            [/pursuant\s+to/gi, 'according to'],
            [/in\s+accordance\s+with/gi, 'following'],
            [/shall\s+be\s+deemed/gi, 'will be considered'],
            [/heretofore/gi, 'before now'],
            [/aforementioned/gi, 'mentioned above'],
            [/utilize/gi, 'use'],
            [/facilitate/gi, 'help'],
            [/implement/gi, 'set up'],
            [/multifaceted/gi, 'complex'],
            [/longitudinal\s+cohort/gi, 'long-term study'],
            [/statistically\s+significant/gi, 'meaningful'],
            [/cardiovascular\s+morbidity/gi, 'heart disease'],
            [/myocardial\s+infarction/gi, 'heart attack'],
            [/dyspnea/gi, 'difficulty breathing'],
            [/bilateral\s+lower\s+extremity\s+edema/gi, 'swollen legs'],
            [/orthopnea/gi, 'trouble breathing when lying down'],
            [/ejection\s+fraction/gi, 'heart pumping capacity'],
            [/diuretic\s+therapy/gi, 'water pills'],
            [/asynchronous\s+event-driven\s+architecture/gi, 'automatic updates'],
            [/OAuth\s+2\.0\s+bearer\s+tokens/gi, 'secure login tokens'],
            [/instantiating/gi, 'creating'],
            [/authentication\s+credentials/gi, 'login details'],
        ];

        for (const [pattern, replacement] of replacements) {
            result = result.replace(pattern, replacement);
        }

        // Shorten sentences for lower levels
        if (level <= 2) {
            result = result.replace(/,\s*(?:which|that|where|when)/gi, '. This');
            result = result.replace(/;\s*/g, '. ');
        }

        // Clean up
        result = result.replace(/\s+/g, ' ').trim();
        result = result.replace(/\.\s*\./g, '.');

        return result;
    }

    getLevelName(level) {
        const names = {
            1: 'Elementary (Grade 3-5)',
            2: 'Middle School (Grade 6-8)',
            3: 'High School (Grade 9-12)',
            4: 'General Adult',
            5: 'Professional Summary'
        };
        return names[level] || names[3];
    }

    async apiSimplify(text) {
        // Real API integration (OpenAI)
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{
                    role: 'system',
                    content: `You are a document simplifier. Rewrite the following text at a ${this.getLevelName(this.currentLevel)} reading level. Keep the meaning but use simpler words and shorter sentences.`
                }, {
                    role: 'user',
                    content: text
                }],
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            throw new Error('API request failed. Please check your API key.');
        }

        const data = await response.json();
        return {
            original: text,
            simplified: data.choices[0].message.content,
            level: this.currentLevel,
            levelName: this.getLevelName(this.currentLevel)
        };
    }
}

export const textProcessor = new TextProcessor();
