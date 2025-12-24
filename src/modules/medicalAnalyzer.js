// Medical Report Analyzer Module
// Extracts medical values from OCR text and analyzes them

import { medicalDatabase, getStatus, statusConfig, getExplanation } from '../data/medicalData.js';

class MedicalReportAnalyzer {
    constructor() {
        this.extractedValues = [];
        this.reportType = null;
        this.patientInfo = {};
    }

    // Main analyze function
    async analyzeReport(text) {
        // Reset state
        this.extractedValues = [];
        this.patientInfo = {};

        // Clean and normalize text
        const cleanedText = this.cleanText(text);

        // Extract patient info
        this.extractPatientInfo(cleanedText);

        // Extract medical values
        this.extractMedicalValues(cleanedText);

        // Determine report type
        this.detectReportType();

        return {
            patientInfo: this.patientInfo,
            reportType: this.reportType,
            values: this.extractedValues,
            summary: this.generateSummary()
        };
    }

    cleanText(text) {
        return text
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .replace(/[^\w\s\.\-\/\:\,\%]/g, ' ')
            .trim();
    }

    extractPatientInfo(text) {
        // Extract patient name
        const namePatterns = [
            /patient\s*(?:name)?\s*[:\-]?\s*([a-z\s]+?)(?=\s*(?:age|sex|gender|date|ref|id|patient)|\d|$)/i,
            /name\s*[:\-]?\s*([a-z\s]+?)(?=\s*(?:age|sex|gender|date|ref|id)|\d|$)/i
        ];

        for (const pattern of namePatterns) {
            const match = text.match(pattern);
            if (match && match[1] && match[1].trim().length > 2) {
                this.patientInfo.name = this.formatName(match[1].trim());
                break;
            }
        }

        // Extract age
        const agePatterns = [
            /age\s*[:\-]?\s*(\d{1,3})\s*(?:years?|yrs?|y)?/i,
            /(\d{1,3})\s*(?:years?|yrs?)\s*old/i
        ];

        for (const pattern of agePatterns) {
            const match = text.match(pattern);
            if (match) {
                const age = parseInt(match[1]);
                if (age > 0 && age < 150) {
                    this.patientInfo.age = age;
                    break;
                }
            }
        }

        // Extract gender
        const genderPatterns = [
            /(?:sex|gender)\s*[:\-]?\s*(male|female|m|f)/i,
            /\b(male|female)\b/i
        ];

        for (const pattern of genderPatterns) {
            const match = text.match(pattern);
            if (match) {
                const g = match[1].toLowerCase();
                this.patientInfo.gender = (g === 'm' || g === 'male') ? 'male' : 'female';
                break;
            }
        }

        // Extract date
        const datePatterns = [
            /(?:date|collected|collection)\s*[:\-]?\s*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i,
            /(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/
        ];

        for (const pattern of datePatterns) {
            const match = text.match(pattern);
            if (match) {
                this.patientInfo.date = match[1];
                break;
            }
        }
    }

    formatName(name) {
        return name
            .split(' ')
            .filter(word => word.length > 0)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    extractMedicalValues(text) {
        // Iterate through all known medical parameters
        for (const [key, param] of Object.entries(medicalDatabase)) {
            // Build regex patterns for this parameter
            const names = [param.name.toLowerCase(), ...param.aliases];

            for (const name of names) {
                // Pattern to match: parameter name followed by a numeric value
                const patterns = [
                    new RegExp(`${this.escapeRegex(name)}\\s*[:\\-]?\\s*(\\d+\\.?\\d*)\\s*(?:${this.escapeRegex(param.unit)})?`, 'i'),
                    new RegExp(`${this.escapeRegex(name)}\\s+(?:is\\s+)?(\\d+\\.?\\d*)`, 'i'),
                    new RegExp(`(\\d+\\.?\\d*)\\s*(?:${this.escapeRegex(param.unit)})?\\s*[\\(\\[]?${this.escapeRegex(name)}`, 'i')
                ];

                for (const pattern of patterns) {
                    const match = text.match(pattern);
                    if (match) {
                        const value = parseFloat(match[1]);
                        if (!isNaN(value) && value > 0) {
                            // Determine which range to use based on gender
                            const gender = this.patientInfo.gender || 'default';
                            const range = param.ranges[gender] || param.ranges.default;

                            // Get status
                            const status = getStatus(value, range);

                            // Add to extracted values (avoid duplicates)
                            if (!this.extractedValues.find(v => v.key === key)) {
                                this.extractedValues.push({
                                    key,
                                    name: param.name,
                                    value,
                                    unit: param.unit,
                                    range,
                                    status,
                                    category: param.category,
                                    description: param.description,
                                    statusConfig: statusConfig[status]
                                });
                            }
                            break;
                        }
                    }
                }
            }
        }

        // Sort by category
        this.extractedValues.sort((a, b) => a.category.localeCompare(b.category));
    }

    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    detectReportType() {
        const categories = [...new Set(this.extractedValues.map(v => v.category))];

        if (categories.length === 0) {
            this.reportType = 'Unknown';
        } else if (categories.includes('CBC') && categories.length === 1) {
            this.reportType = 'Complete Blood Count (CBC)';
        } else if (categories.includes('Lipid Panel')) {
            this.reportType = 'Lipid Profile';
        } else if (categories.includes('Blood Sugar')) {
            this.reportType = 'Blood Sugar Test';
        } else if (categories.includes('Thyroid')) {
            this.reportType = 'Thyroid Function Test';
        } else if (categories.includes('Liver Function')) {
            this.reportType = 'Liver Function Test';
        } else if (categories.includes('Kidney Function')) {
            this.reportType = 'Kidney Function Test';
        } else if (categories.length > 2) {
            this.reportType = 'Comprehensive Metabolic Panel';
        } else {
            this.reportType = categories.join(' & ') + ' Report';
        }
    }

    generateSummary() {
        const total = this.extractedValues.length;
        const normal = this.extractedValues.filter(v => v.status === 'normal').length;
        const low = this.extractedValues.filter(v => v.status === 'low').length;
        const high = this.extractedValues.filter(v => v.status === 'high').length;
        const borderline = this.extractedValues.filter(v => v.status === 'borderline').length;

        return {
            total,
            normal,
            low,
            high,
            borderline,
            percentNormal: total > 0 ? Math.round((normal / total) * 100) : 0
        };
    }

    // Generate HTML for results display
    getResultsHTML(result) {
        const { patientInfo, reportType, values, summary } = result;

        // Patient info section
        const patientHTML = patientInfo.name || patientInfo.age || patientInfo.gender ? `
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6 border border-blue-100">
                <div class="flex items-center gap-3 mb-2">
                    <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    <span class="font-semibold text-slate-900">Patient Information</span>
                </div>
                <div class="flex flex-wrap gap-4 text-sm">
                    ${patientInfo.name ? `<span><strong>Name:</strong> ${patientInfo.name}</span>` : ''}
                    ${patientInfo.age ? `<span><strong>Age:</strong> ${patientInfo.age} years</span>` : ''}
                    ${patientInfo.gender ? `<span><strong>Gender:</strong> ${patientInfo.gender.charAt(0).toUpperCase() + patientInfo.gender.slice(1)}</span>` : ''}
                    ${patientInfo.date ? `<span><strong>Date:</strong> ${patientInfo.date}</span>` : ''}
                </div>
            </div>
        ` : '';

        // Summary section
        const summaryHTML = `
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div class="bg-slate-100 rounded-lg p-3 text-center">
                    <div class="text-2xl font-bold text-slate-900">${summary.total}</div>
                    <div class="text-xs text-slate-600">Tests Found</div>
                </div>
                <div class="bg-emerald-100 rounded-lg p-3 text-center">
                    <div class="text-2xl font-bold text-emerald-700">${summary.normal}</div>
                    <div class="text-xs text-emerald-600">Normal</div>
                </div>
                <div class="bg-amber-100 rounded-lg p-3 text-center">
                    <div class="text-2xl font-bold text-amber-700">${summary.low}</div>
                    <div class="text-xs text-amber-600">Low</div>
                </div>
                <div class="bg-red-100 rounded-lg p-3 text-center">
                    <div class="text-2xl font-bold text-red-700">${summary.high}</div>
                    <div class="text-xs text-red-600">High</div>
                </div>
            </div>
        `;

        // Values table
        let valuesHTML = '';
        if (values.length > 0) {
            // Group by category
            const grouped = {};
            values.forEach(v => {
                if (!grouped[v.category]) grouped[v.category] = [];
                grouped[v.category].push(v);
            });

            for (const [category, items] of Object.entries(grouped)) {
                valuesHTML += `
                    <div class="mb-6">
                        <h4 class="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                            <svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
                            </svg>
                            ${category}
                        </h4>
                        <div class="space-y-2">
                            ${items.map(v => this.getValueRowHTML(v)).join('')}
                        </div>
                    </div>
                `;
            }
        } else {
            valuesHTML = `
                <div class="text-center py-8 text-slate-500">
                    <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p class="font-medium">No medical values detected</p>
                    <p class="text-sm mt-1">Make sure the image is clear and contains a valid medical report</p>
                </div>
            `;
        }

        return `
            <div>
                <div class="flex items-center gap-2 mb-4">
                    <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <span class="font-bold text-lg text-slate-900">${reportType}</span>
                </div>
                ${patientHTML}
                ${summaryHTML}
                ${valuesHTML}
                <div class="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div class="flex items-start gap-2">
                        <svg class="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                        </svg>
                        <div class="text-sm text-amber-800">
                            <strong>Disclaimer:</strong> This analysis is for informational purposes only and is NOT a substitute for professional medical advice. Always consult your doctor for proper interpretation of your medical reports.
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getValueRowHTML(v) {
        const sc = v.statusConfig;
        const rangeText = v.range.low !== undefined && v.range.high !== undefined
            ? `${v.range.low} - ${v.range.high} ${v.unit}`
            : `< ${v.range.high || v.range.borderline} ${v.unit}`;

        // Get explanation for this value
        const explanation = getExplanation(v.key, v.status);

        return `
            <div class="p-3 ${sc.bgColor} ${sc.borderColor} border rounded-lg">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex-1">
                        <div class="font-medium text-slate-900">${v.name}</div>
                        <div class="text-xs text-slate-500">Normal: ${rangeText}</div>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="text-right">
                            <div class="font-bold text-slate-900">${v.value} <span class="text-sm font-normal">${v.unit}</span></div>
                        </div>
                        <div class="flex items-center gap-1 px-2 py-1 rounded-full ${sc.bgColor} ${sc.textColor} border ${sc.borderColor}">
                            <span class="text-sm">${sc.icon}</span>
                            <span class="text-xs font-semibold">${sc.label}</span>
                        </div>
                    </div>
                </div>
                <div class="text-sm text-slate-700 mt-2 pt-2 border-t ${sc.borderColor}">
                    💡 ${explanation}
                </div>
            </div>
        `;
    }
}

export const medicalAnalyzer = new MedicalReportAnalyzer();
