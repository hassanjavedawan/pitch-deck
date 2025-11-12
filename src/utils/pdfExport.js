import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportToPDF = async (slides, setCurrentSlide) => {
  try {
    // Create PDF instance
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Get slide container
    const slideContainer = document.querySelector('[data-slide-container]');
    if (!slideContainer) {
      throw new Error('Slide container not found');
    }

    // Show loading indicator
    const loadingDiv = document.createElement('div');
    loadingDiv.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        font-family: Arial, sans-serif;
      ">
        <div style="text-align: center;">
          <div style="font-size: 24px; margin-bottom: 20px;">Generating PDF...</div>
          <div style="font-size: 16px;">Processing slide <span id="current-slide">1</span> of ${slides.length}</div>
        </div>
      </div>
    `;
    document.body.appendChild(loadingDiv);

    // Process each slide
    for (let i = 0; i < slides.length; i++) {
      // Update loading indicator
      const currentSlideSpan = document.getElementById('current-slide');
      if (currentSlideSpan) {
        currentSlideSpan.textContent = i + 1;
      }

      // Switch to current slide
      setCurrentSlide(i);
      
      // Wait for slide to render
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Capture slide as canvas
      const canvas = await html2canvas(slideContainer, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#1f2937',
        width: slideContainer.offsetWidth,
        height: slideContainer.offsetHeight,
        scrollX: 0,
        scrollY: 0
      });

      // Convert canvas to image
      const imgData = canvas.toDataURL('image/png');
      
      // Add page to PDF (except for first slide)
      if (i > 0) {
        pdf.addPage();
      }

      // Calculate dimensions to fit A4 landscape
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Maintain aspect ratio
      const canvasAspectRatio = canvas.width / canvas.height;
      const pdfAspectRatio = pdfWidth / pdfHeight;
      
      let imgWidth, imgHeight, x, y;
      
      if (canvasAspectRatio > pdfAspectRatio) {
        // Canvas is wider than PDF page
        imgWidth = pdfWidth;
        imgHeight = pdfWidth / canvasAspectRatio;
        x = 0;
        y = (pdfHeight - imgHeight) / 2;
      } else {
        // Canvas is taller than PDF page
        imgHeight = pdfHeight;
        imgWidth = pdfHeight * canvasAspectRatio;
        x = (pdfWidth - imgWidth) / 2;
        y = 0;
      }

      // Add image to PDF
      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
    }

    // Remove loading indicator
    document.body.removeChild(loadingDiv);

    // Save PDF
    const fileName = `CheckMate-Solutions-Pitch-Deck-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);

    // Reset to first slide
    setCurrentSlide(0);

    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    
    // Remove loading indicator if it exists
    const loadingDiv = document.querySelector('[style*="position: fixed"]');
    if (loadingDiv) {
      document.body.removeChild(loadingDiv);
    }
    
    // Show error message
    alert('Error generating PDF. Please try again.');
    return false;
  }
};
