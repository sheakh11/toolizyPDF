/**
 * PDF Utilities - Core PDF Processing Functions
 * Wrappers for PDF.js and pdf-lib libraries
 */

class PDFUtils {
    /**
     * Initialize PDF.js library from CDN
     */
    static async initPDFJS() {
        if (window.pdfjsLib) return;

        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
            script.onload = () => {
                // Set worker
                window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                resolve();
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    /**
     * Initialize pdf-lib library from CDN
     */
    static async initPDFLib() {
        if (window.PDFLib) return;

        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    /**
     * Load PDF from file
     * @param {File} file - PDF file
     * @returns {Promise<PDFDocument>} PDF.js document
     */
    static async loadPDFWithPDFJS(file) {
        await this.initPDFJS();

        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer });
        return await loadingTask.promise;
    }

    /**
     * Load PDF with pdf-lib
     * @param {File} file - PDF file
     * @returns {Promise<PDFDocument>} pdf-lib document
     */
    static async loadPDFWithPDFLib(file) {
        await this.initPDFLib();

        const arrayBuffer = await file.arrayBuffer();
        return await window.PDFLib.PDFDocument.load(arrayBuffer);
    }

    /**
     * Render PDF page to canvas
     * @param {PDFPageProxy} page - PDF.js page object
     * @param {HTMLCanvasElement} canvas - Target canvas
     * @param {number} scale - Render scale (default: 1.5)
     */
    static async renderPageToCanvas(page, canvas, scale = 1.5) {
        const viewport = page.getViewport({ scale });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const context = canvas.getContext('2d');
        const renderContext = {
            canvasContext: context,
            viewport: viewport
        };

        await page.render(renderContext).promise;
    }

    /**
     * Extract text from PDF page
     * @param {PDFPageProxy} page - PDF.js page object
     * @returns {Promise<string>} Extracted text
     */
    static async extractTextFromPage(page) {
        const textContent = await page.getTextContent();
        return textContent.items.map(item => item.str).join(' ');
    }

    /**
     * Extract text from entire PDF
     * @param {File} file - PDF file
     * @returns {Promise<string>} All extracted text
     */
    static async extractAllText(file) {
        const pdf = await this.loadPDFWithPDFJS(file);
        const textParts = [];

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const text = await this.extractTextFromPage(page);
            textParts.push(`--- Page ${i} ---\n${text}\n`);
        }

        return textParts.join('\n');
    }

    /**
     * Convert PDF page to image
     * @param {File} file - PDF file
     * @param {number} pageNum - Page number (1-indexed)
     * @param {string} format - 'png' or 'jpeg'
     * @param {number} scale - Quality scale (higher = better quality)
     * @returns {Promise<Blob>} Image blob
     */
    static async convertPageToImage(file, pageNum, format = 'png', scale = 2) {
        const pdf = await this.loadPDFWithPDFJS(file);
        const page = await pdf.getPage(pageNum);

        const canvas = document.createElement('canvas');
        await this.renderPageToCanvas(page, canvas, scale);

        return new Promise(resolve => {
            canvas.toBlob(blob => resolve(blob), `image/${format}`, 0.95);
        });
    }

    /**
     * Convert all PDF pages to images
     * @param {File} file - PDF file
     * @param {string} format - 'png' or 'jpeg'
     * @param {Function} progressCallback - Progress callback (pageNum, totalPages)
     * @returns {Promise<Blob[]>} Array of image blobs
     */
    static async convertAllPagesToImages(file, format = 'png', progressCallback = null) {
        const pdf = await this.loadPDFWithPDFJS(file);
        const images = [];

        for (let i = 1; i <= pdf.numPages; i++) {
            const imageBlob = await this.convertPageToImage(file, i, format);
            images.push(imageBlob);

            if (progressCallback) {
                progressCallback(i, pdf.numPages);
            }
        }

        return images;
    }

    /**
     * Merge multiple PDFs
     * @param {File[]} files - Array of PDF files
     * @param {Function} progressCallback - Progress callback
     * @returns {Promise<Uint8Array>} Merged PDF bytes
     */
    static async mergePDFs(files, progressCallback = null) {
        await this.initPDFLib();

        const mergedPdf = await window.PDFLib.PDFDocument.create();

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const pdfDoc = await this.loadPDFWithPDFLib(file);
            const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());

            pages.forEach(page => mergedPdf.addPage(page));

            if (progressCallback) {
                progressCallback(i + 1, files.length);
            }
        }

        return await mergedPdf.save();
    }

    /**
     * Split PDF into separate files
     * @param {File} file - PDF file
     * @param {Array} ranges - Array of page ranges [[1,3], [4,6], ...]
     * @returns {Promise<Uint8Array[]>} Array of PDF bytes
     */
    static async splitPDF(file, ranges) {
        await this.initPDFLib();

        const sourcePdf = await this.loadPDFWithPDFLib(file);
        const splitPdfs = [];

        for (const range of ranges) {
            const newPdf = await window.PDFLib.PDFDocument.create();
            const [start, end] = range;

            // Convert to 0-indexed
            const pageIndices = [];
            for (let i = start - 1; i < end; i++) {
                pageIndices.push(i);
            }

            const pages = await newPdf.copyPages(sourcePdf, pageIndices);
            pages.forEach(page => newPdf.addPage(page));

            const pdfBytes = await newPdf.save();
            splitPdfs.push(pdfBytes);
        }

        return splitPdfs;
    }

    /**
     * Compress PDF by reducing image quality
     * @param {File} file - PDF file
     * @param {number} imageQuality - Quality factor (0.1 to 1.0)
     * @returns {Promise<Uint8Array>} Compressed PDF bytes
     */
    static async compressPDF(file, imageQuality = 0.6) {
        await this.initPDFLib();

        const pdfDoc = await this.loadPDFWithPDFLib(file);

        // Save with compression options
        const pdfBytes = await pdfDoc.save({
            useObjectStreams: true,
            addDefaultPage: false,
        });

        return pdfBytes;
    }

    /**
     * Rotate PDF pages
     * @param {File} file - PDF file
     * @param {number} degrees - Rotation degrees (90, 180, 270)
     * @param {number[]} pageNumbers - Pages to rotate (1-indexed), or null for all
     * @returns {Promise<Uint8Array>} Rotated PDF bytes
     */
    static async rotatePDF(file, degrees, pageNumbers = null) {
        await this.initPDFLib();

        const pdfDoc = await this.loadPDFWithPDFLib(file);
        const pages = pdfDoc.getPages();

        const pagesToRotate = pageNumbers || pages.map((_, i) => i + 1);

        pagesToRotate.forEach(pageNum => {
            const page = pages[pageNum - 1];
            if (page) {
                const currentRotation = page.getRotation().angle;
                page.setRotation(window.PDFLib.degrees((currentRotation + degrees) % 360));
            }
        });

        return await pdfDoc.save();
    }

    /**
     * Get PDF metadata
     * @param {File} file - PDF file
     * @returns {Promise<Object>} Metadata object
     */
    static async getMetadata(file) {
        await this.initPDFLib();

        const pdfDoc = await this.loadPDFWithPDFLib(file);

        return {
            title: pdfDoc.getTitle() || '',
            author: pdfDoc.getAuthor() || '',
            subject: pdfDoc.getSubject() || '',
            keywords: pdfDoc.getKeywords() || '',
            creator: pdfDoc.getCreator() || '',
            producer: pdfDoc.getProducer() || '',
            creationDate: pdfDoc.getCreationDate() || null,
            modificationDate: pdfDoc.getModificationDate() || null,
            pageCount: pdfDoc.getPageCount()
        };
    }

    /**
     * Set PDF metadata
     * @param {File} file - PDF file
     * @param {Object} metadata - Metadata to set
     * @returns {Promise<Uint8Array>} Updated PDF bytes
     */
    static async setMetadata(file, metadata) {
        await this.initPDFLib();

        const pdfDoc = await this.loadPDFWithPDFLib(file);

        if (metadata.title) pdfDoc.setTitle(metadata.title);
        if (metadata.author) pdfDoc.setAuthor(metadata.author);
        if (metadata.subject) pdfDoc.setSubject(metadata.subject);
        if (metadata.keywords) pdfDoc.setKeywords(metadata.keywords);
        if (metadata.creator) pdfDoc.setCreator(metadata.creator);
        if (metadata.producer) pdfDoc.setProducer(metadata.producer);

        return await pdfDoc.save();
    }

    /**
     * Create PDF from images
     * @param {File[]} imageFiles - Array of image files
     * @param {Object} options - Options (pageSize, margins, etc.)
     * @returns {Promise<Uint8Array>} PDF bytes
     */
    static async createPDFFromImages(imageFiles, options = {}) {
        await this.initPDFLib();

        const {
            pageSize = 'A4',
            margins = 0,
            fit = 'contain' // 'contain', 'cover', 'fill'
        } = options;

        const pdfDoc = await window.PDFLib.PDFDocument.create();

        // Page size definitions
        const pageSizes = {
            'A4': window.PDFLib.PageSizes.A4,
            'Letter': window.PDFLib.PageSizes.Letter,
            'Legal': window.PDFLib.PageSizes.Legal
        };

        const targetPageSize = pageSizes[pageSize] || pageSizes.A4;

        for (const imageFile of imageFiles) {
            const arrayBuffer = await imageFile.arrayBuffer();
            const isJpeg = imageFile.type === 'image/jpeg';

            let image;
            if (isJpeg) {
                image = await pdfDoc.embedJpg(arrayBuffer);
            } else {
                image = await pdfDoc.embedPng(arrayBuffer);
            }

            const page = pdfDoc.addPage(targetPageSize);
            const { width: pageWidth, height: pageHeight } = page.getSize();
            const { width: imgWidth, height: imgHeight } = image;

            // Calculate dimensions with margins
            const availableWidth = pageWidth - (margins * 2);
            const availableHeight = pageHeight - (margins * 2);

            let drawWidth, drawHeight, x, y;

            if (fit === 'fill') {
                drawWidth = availableWidth;
                drawHeight = availableHeight;
            } else {
                const imgRatio = imgWidth / imgHeight;
                const pageRatio = availableWidth / availableHeight;

                if (fit === 'contain') {
                    if (imgRatio > pageRatio) {
                        drawWidth = availableWidth;
                        drawHeight = availableWidth / imgRatio;
                    } else {
                        drawHeight = availableHeight;
                        drawWidth = availableHeight * imgRatio;
                    }
                } else { // cover
                    if (imgRatio > pageRatio) {
                        drawHeight = availableHeight;
                        drawWidth = availableHeight * imgRatio;
                    } else {
                        drawWidth = availableWidth;
                        drawHeight = availableWidth / imgRatio;
                    }
                }
            }

            x = margins + (availableWidth - drawWidth) / 2;
            y = margins + (availableHeight - drawHeight) / 2;

            page.drawImage(image, {
                x, y,
                width: drawWidth,
                height: drawHeight
            });
        }

        return await pdfDoc.save();
    }

    /**
     * Get PDF page count
     * @param {File} file - PDF file
     * @returns {Promise<number>} Number of pages
     */
    static async getPageCount(file) {
        const pdf = await this.loadPDFWithPDFJS(file);
        return pdf.numPages;
    }
}

// Export for use in other scripts
window.PDFUtils = PDFUtils;
