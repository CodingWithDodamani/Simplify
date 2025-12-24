// File Upload Handler - PDF and Image processing
import { ui } from './ui.js';

class FileUploadHandler {
    constructor() {
        this.maxPdfSize = 10 * 1024 * 1024; // 10MB
        this.maxImageSize = 5 * 1024 * 1024; // 5MB
        this.pdfWorkerLoaded = false;
        this.tesseractWorkerLoaded = false;
    }

    // Initialize PDF.js worker
    async initPdfWorker() {
        if (this.pdfWorkerLoaded) return;
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
        this.pdfjsLib = pdfjsLib;
        this.pdfWorkerLoaded = true;
    }

    // Extract text from PDF
    async extractFromPdf(file) {
        if (file.size > this.maxPdfSize) {
            throw new Error('PDF file is too large. Maximum size is 10MB.');
        }

        await this.initPdfWorker();

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await this.pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        let fullText = '';
        const totalPages = pdf.numPages;

        for (let i = 1; i <= totalPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n\n';
        }

        return {
            text: fullText.trim(),
            pages: totalPages,
            filename: file.name
        };
    }

    // Extract text from image using OCR
    async extractFromImage(file) {
        if (file.size > this.maxImageSize) {
            throw new Error('Image file is too large. Maximum size is 5MB.');
        }

        const Tesseract = await import('tesseract.js');

        ui.toast('Starting OCR... This may take a moment.', 'info');

        const result = await Tesseract.recognize(file, 'eng', {
            logger: (m) => {
                if (m.status === 'recognizing text') {
                    // Could update progress here
                }
            }
        });

        return {
            text: result.data.text.trim(),
            confidence: Math.round(result.data.confidence),
            filename: file.name
        };
    }

    // Validate file type
    validateFile(file) {
        const validTypes = {
            pdf: ['application/pdf'],
            image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
        };

        if (validTypes.pdf.includes(file.type)) {
            return 'pdf';
        } else if (validTypes.image.includes(file.type)) {
            return 'image';
        }

        throw new Error('Invalid file type. Please upload a PDF or image file.');
    }

    // Process any file
    async processFile(file) {
        const fileType = this.validateFile(file);

        if (fileType === 'pdf') {
            return await this.extractFromPdf(file);
        } else {
            return await this.extractFromImage(file);
        }
    }

    // Create drop zone functionality
    setupDropZone(element, onFileSelect) {
        element.addEventListener('dragover', (e) => {
            e.preventDefault();
            element.classList.add('drag-over');
        });

        element.addEventListener('dragleave', (e) => {
            e.preventDefault();
            element.classList.remove('drag-over');
        });

        element.addEventListener('drop', async (e) => {
            e.preventDefault();
            element.classList.remove('drag-over');

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                onFileSelect(files[0]);
            }
        });
    }
}

export const fileUpload = new FileUploadHandler();
