/* ==========================================
   FUTURISTIC SLIDE EDITOR - CORE LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const slideFrame = document.getElementById('slideFrame');
  const slide = document.getElementById('slide');
  const coverCard = document.getElementById('coverCard');
  const coverCardContainer = document.getElementById('coverCardContainer');
  
  // Inputs & Sidebar controls
  const inputTitle = document.getElementById('inputTitle');
  const inputSubtitle = document.getElementById('inputSubtitle');
  const inputPresenter = document.getElementById('inputPresenter');
  const inputDate = document.getElementById('inputDate');
  
  const fontSelect = document.getElementById('fontSelect');
  const titleSize = document.getElementById('titleSize');
  const titleSpacing = document.getElementById('titleSpacing');
  const textGlow = document.getElementById('textGlow');
  const textColor = document.getElementById('textColor');
  
  const toggleCard = document.getElementById('toggleCard');
  const cardControlsSubset = document.getElementById('cardControlsSubset');
  const cardBlur = document.getElementById('cardBlur');
  const cardOpacity = document.getElementById('cardOpacity');
  const cardRadius = document.getElementById('cardRadius');
  const cardWidth = document.getElementById('cardWidth');
  const glowColor = document.getElementById('glowColor');
  
  const overlayVignette = document.getElementById('overlayVignette');
  const overlayGrid = document.getElementById('overlayGrid');
  const toggleNodes = document.getElementById('toggleNodes');
  const toggleScanner = document.getElementById('toggleScanner');
  
  const btnExport = document.getElementById('btnExport');
  const btnFullscreen = document.getElementById('btnFullscreen');
  
  // Slide Text Displays
  const slideTitle = document.getElementById('slideTitle');
  const slideSubtitle = document.getElementById('slideSubtitle');
  const slidePresenter = document.getElementById('slidePresenter');
  const slideDate = document.getElementById('slideDate');
  
  // Tech Overlays elements
  const gridOverlay = document.getElementById('gridOverlay');
  const vignetteOverlay = document.getElementById('vignetteOverlay');
  const scannerLine = document.getElementById('scannerLine');
  const iotNodesContainer = document.getElementById('iotNodes');
  const flowPaths = document.querySelector('.slide-flow-paths');
  
  // Telemetry Tooltip
  const telemetryTooltip = document.getElementById('telemetryTooltip');
  const tooltipTitle = document.getElementById('tooltipTitle');
  const tooltipBody = document.getElementById('tooltipBody');

  // Sidebar toggling
  const controlPanel = document.getElementById('controlPanel');
  const closeSidebarBtn = document.getElementById('closeSidebar');
  const openSidebarBtn = document.getElementById('openSidebar');

  // Theme presets map
  const colorThemes = {
    white: {
      color: 'hsl(0, 0%, 100%)',
      glow: 'rgba(255, 255, 255, 0.35)'
    },
    cyan: {
      color: 'hsl(182, 100%, 50%)',
      glow: 'rgba(0, 242, 254, 0.45)'
    },
    emerald: {
      color: 'hsl(150, 100%, 45%)',
      glow: 'rgba(16, 185, 129, 0.45)'
    },
    gold: {
      color: 'hsl(38, 100%, 55%)',
      glow: 'rgba(245, 158, 11, 0.45)'
    }
  };

  /* ==========================================
     1. SIDEBAR TOGGLE & NAVIGATION
     ========================================== */
  closeSidebarBtn.addEventListener('click', () => {
    controlPanel.classList.add('collapsed');
    openSidebarBtn.style.display = 'flex';
    setTimeout(resizeSlide, 400); // Trigger resize after transition completes
  });

  openSidebarBtn.addEventListener('click', () => {
    controlPanel.classList.remove('collapsed');
    openSidebarBtn.style.display = 'none';
    setTimeout(resizeSlide, 400);
  });


  /* ==========================================
     2. DYNAMIC SLIDE SCALING
     ========================================== */
  function resizeSlide() {
    if (!slideFrame || !slide) return;
    
    // Get viewport boundaries inside workspace
    const w = slideFrame.clientWidth - 64; // Horizontal margins
    const h = slideFrame.clientHeight - 64; // Vertical margins
    
    // Compute optimal 16:9 scale factor
    const scale = Math.min(w / 1920, h / 1080);
    
    // Assign custom CSS property to scale container
    slide.style.setProperty('--slide-scale', scale);
  }
  
  window.addEventListener('resize', resizeSlide);
  resizeSlide(); // Initial call
  // Extra trigger to ensure loading fonts don't shift layout
  setTimeout(resizeSlide, 500);


  /* ==========================================
     3. SYNC TEXT FIELDS (BIDIRECTIONAL)
     ========================================== */
  // Sidebar Input -> Slide Preview
  inputTitle.addEventListener('input', (e) => {
    slideTitle.textContent = e.target.value;
  });
  inputSubtitle.addEventListener('input', (e) => {
    slideSubtitle.textContent = e.target.value;
  });
  inputPresenter.addEventListener('input', (e) => {
    slidePresenter.textContent = e.target.value;
  });
  inputDate.addEventListener('input', (e) => {
    slideDate.textContent = e.target.value;
  });

  // Slide Preview (Editable Content) -> Sidebar Input
  slideTitle.addEventListener('input', (e) => {
    inputTitle.value = e.target.textContent;
  });
  slideSubtitle.addEventListener('input', (e) => {
    inputSubtitle.value = e.target.textContent;
  });
  slidePresenter.addEventListener('input', (e) => {
    inputPresenter.value = e.target.textContent;
  });
  slideDate.addEventListener('input', (e) => {
    inputDate.value = e.target.textContent;
  });


  /* ==========================================
     4. TYPOGRAPHY AND STYLING CONFIGURATIONS
     ========================================== */
  fontSelect.addEventListener('change', (e) => {
    slide.style.setProperty('--font-primary', e.target.value);
  });

  titleSize.addEventListener('input', (e) => {
    slide.style.setProperty('--title-size', `${e.target.value}vw`);
  });

  titleSpacing.addEventListener('input', (e) => {
    slide.style.setProperty('--title-spacing', `${e.target.value}em`);
  });

  textGlow.addEventListener('input', (e) => {
    slide.style.setProperty('--title-glow', e.target.value);
  });

  textColor.addEventListener('change', (e) => {
    const theme = colorThemes[e.target.value];
    slide.style.setProperty('--theme-color', theme.color);
    slide.style.setProperty('--theme-glow', theme.glow);
    
    // Also update logo glow icon color for consistency
    document.documentElement.style.setProperty('--theme-color', theme.color);
  });


  /* ==========================================
     5. TITLE CARD GLASSMORPHISM CONFIG
     ========================================== */
  toggleCard.addEventListener('change', (e) => {
    if (e.target.checked) {
      coverCard.style.display = 'flex';
      cardControlsSubset.style.display = 'flex';
    } else {
      coverCard.style.display = 'none';
      cardControlsSubset.style.display = 'none';
    }
  });

  cardBlur.addEventListener('input', (e) => {
    slide.style.setProperty('--card-blur', `${e.target.value}px`);
  });

  cardOpacity.addEventListener('input', (e) => {
    slide.style.setProperty('--card-opacity', e.target.value);
  });

  cardRadius.addEventListener('input', (e) => {
    slide.style.setProperty('--card-radius', `${e.target.value}px`);
  });

  cardWidth.addEventListener('input', (e) => {
    slide.style.setProperty('--card-width', `${e.target.value}%`);
  });

  glowColor.addEventListener('change', (e) => {
    slide.style.setProperty('--card-border-glow', e.target.value);
  });


  /* ==========================================
     6. FUTURISTIC TECH OVERLAYS
     ========================================== */
  overlayVignette.addEventListener('input', (e) => {
    slide.style.setProperty('--vignette-opacity', e.target.value);
  });

  overlayGrid.addEventListener('input', (e) => {
    slide.style.setProperty('--grid-opacity', e.target.value);
  });

  toggleNodes.addEventListener('change', (e) => {
    iotNodesContainer.style.display = e.target.checked ? 'block' : 'none';
  });

  toggleScanner.addEventListener('change', (e) => {
    if (e.target.checked) {
      scannerLine.style.animationPlayState = 'running';
      flowPaths.style.display = 'block';
    } else {
      scannerLine.style.animationPlayState = 'paused';
      scannerLine.style.top = '-10px'; // hide scanner line
      flowPaths.style.display = 'none';
    }
  });


  /* ==========================================
     7. INTERACTIVE IOT SENSOR NODES (TELEMETRY)
     ========================================== */
  const nodes = document.querySelectorAll('.iot-node');
  
  nodes.forEach(node => {
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      
      const sensorName = node.getAttribute('data-sensor');
      const sensorInfo = node.getAttribute('data-info');
      
      tooltipTitle.textContent = sensorName;
      tooltipBody.innerHTML = sensorInfo;
      
      // Determine position relative to slide dimensions
      // Convert node percentage values to actual pixels on 1920x1080 canvas
      const nodeTop = parseFloat(node.style.top);
      const nodeLeft = parseFloat(node.style.left);
      
      // Tooltip position (display it slightly offset from the clicked node)
      let tooltipX = (nodeLeft > 50) ? (nodeLeft - 18) : (nodeLeft + 2);
      let tooltipY = (nodeTop > 70) ? (nodeTop - 25) : (nodeTop + 2);
      
      telemetryTooltip.style.top = `${tooltipY}%`;
      telemetryTooltip.style.left = `${tooltipX}%`;
      
      // Open tooltip
      telemetryTooltip.classList.add('active');
    });
  });

  // Hide telemetry on clicking anywhere else on the slide
  slide.addEventListener('click', () => {
    telemetryTooltip.classList.remove('active');
  });


  /* ==========================================
     8. PRESENTATION MODE (FULLSCREEN)
     ========================================== */
  let exitBtnCreated = false;
  
  function createExitPresentButton() {
    if (exitBtnCreated) return;
    
    const exitBtn = document.createElement('button');
    exitBtn.className = 'exit-present-overlay';
    exitBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6L6 18M6 6l12 12"></path>
      </svg>
      Exit Presentation
    `;
    
    slideFrame.appendChild(exitBtn);
    exitBtn.addEventListener('click', exitFullscreen);
    exitBtnCreated = true;
  }

  function enterFullscreen() {
    createExitPresentButton();
    
    // Request fullscreen on frame containing slide
    if (slideFrame.requestFullscreen) {
      slideFrame.requestFullscreen();
    } else if (slideFrame.webkitRequestFullscreen) { /* Safari */
      slideFrame.webkitRequestFullscreen();
    } else if (slideFrame.msRequestFullscreen) { /* IE11 */
      slideFrame.msRequestFullscreen();
    } else {
      // Fallback class
      document.body.classList.add('presentation-active');
      resizeSlide();
    }
  }

  function exitFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    
    document.body.classList.remove('presentation-active');
    resizeSlide();
  }

  // Monitor browser fullscreen state changes
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  
  function handleFullscreenChange() {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFullscreen) {
      document.body.classList.remove('presentation-active');
      const exitBtn = document.querySelector('.exit-present-overlay');
      if (exitBtn) {
        exitBtn.remove();
        exitBtnCreated = false;
      }
    }
    resizeSlide();
  }

  btnFullscreen.addEventListener('click', enterFullscreen);


  /* ==========================================
     9. HIGH-RESOLUTION EXPORT ENGINE (CANVAS)
     ========================================== */
  btnExport.addEventListener('click', () => {
    // Show spinner state on button
    const origHTML = btnExport.innerHTML;
    btnExport.innerHTML = `
      <svg class="spinner" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <line x1="12" y1="2" x2="12" y2="6"></line>
        <line x1="12" y1="18" x2="12" y2="22"></line>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
        <line x1="2" y1="12" x2="6" y2="12"></line>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
      </svg>
      Compiling Slide...
    `;
    btnExport.style.pointerEvents = 'none';

    // Inject spinner CSS dynamically if not present
    if (!document.getElementById('spinCSS')) {
      const style = document.createElement('style');
      style.id = 'spinCSS';
      style.textContent = `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `;
      document.head.appendChild(style);
    }

    // Load slide background image
    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.src = 'presentation_cover_background.png';

    bgImg.onload = () => {
      // 1. Create a 1920x1080 canvas
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');

      // 2. Draw Background image
      ctx.drawImage(bgImg, 0, 0, 1920, 1080);

      // 3. Draw flow lines if visible
      if (toggleScanner.checked) {
        ctx.save();
        // Render flow lines onto canvas using similar geometries
        // Line 1
        ctx.strokeStyle = colorThemes[textColor.value].glow;
        ctx.lineWidth = 3;
        ctx.setLineDash([16, 24]);
        ctx.beginPath();
        ctx.moveTo(720, 172); // Scaled from svg path ratios (multiplying node dimensions)
        ctx.bezierCurveTo(921, 312, 940, 496, 480, 896);
        ctx.stroke();

        // Line 2
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 20]);
        ctx.beginPath();
        ctx.moveTo(940, 496);
        ctx.bezierCurveTo(1152, 571, 1305, 518, 1900, 658);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw grid overlay
      const gridOp = parseFloat(slide.style.getPropertyValue('--grid-opacity') || overlayGrid.value);
      if (gridOp > 0) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 255, 255, ${gridOp * 0.35})`;
        ctx.lineWidth = 1;
        // Draw vertical grid lines
        for (let x = 80; x < 1920; x += 80) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, 1080);
          ctx.stroke();
        }
        // Draw horizontal grid lines
        for (let y = 80; y < 1080; y += 80) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(1920, y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Draw Vignette
      const vigOp = parseFloat(slide.style.getPropertyValue('--vignette-opacity') || overlayVignette.value);
      if (vigOp > 0) {
        ctx.save();
        const grad = ctx.createRadialGradient(960, 540, 400, 960, 540, 1100);
        grad.addColorStop(0, 'rgba(4, 8, 16, 0)');
        grad.addColorStop(1, `rgba(4, 8, 16, ${vigOp * 0.95})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1920, 1080);
        ctx.restore();
      }

      // 6. Draw IoT Sensor Nodes if enabled
      if (toggleNodes.checked) {
        ctx.save();
        // Sat 1 node (15%, 20%)
        drawSensorNode(ctx, 0.20 * 1920, 0.15 * 1080, colorThemes.cyan.color);
        // Sat 2 node (36%, 87%)
        drawSensorNode(ctx, 0.87 * 1920, 0.36 * 1080, colorThemes.emerald.color);
        // Node W03 (53%, 13%)
        drawSensorNode(ctx, 0.13 * 1920, 0.53 * 1080, colorThemes.cyan.color);
        // Node W12 (72%, 52%)
        drawSensorNode(ctx, 0.52 * 1920, 0.72 * 1080, colorThemes.emerald.color);
        // Soil S9 (58%, 63%)
        drawSensorNode(ctx, 0.63 * 1920, 0.58 * 1080, colorThemes.cyan.color);
        // Soil S10 (84%, 83%)
        drawSensorNode(ctx, 0.83 * 1920, 0.84 * 1080, colorThemes.emerald.color);
        ctx.restore();
      }

      // 7. Draw Glassmorphism Card (Simulated Blur & Glass Edge)
      if (toggleCard.checked) {
        ctx.save();
        
        // Fetch properties
        const blurVal = parseInt(slide.style.getPropertyValue('--card-blur') || cardBlur.value);
        const cardOp = parseFloat(slide.style.getPropertyValue('--card-opacity') || cardOpacity.value);
        const cardRad = parseInt(slide.style.getPropertyValue('--card-radius') || cardRadius.value);
        const cardWPercent = parseInt(slide.style.getPropertyValue('--card-width') || cardWidth.value);
        
        // Calculate exact dimensions in 1920x1080 coordinate space
        const scaleVal = parseFloat(slide.style.getPropertyValue('--slide-scale')) || 1;
        const slideRect = slide.getBoundingClientRect();
        const cardRect = coverCard.getBoundingClientRect();
        
        const cardW = cardRect.width / scaleVal;
        const cardH = cardRect.height / scaleVal;
        const cardX = (1920 - cardW) / 2;
        const cardY = (1080 - cardH) / 2;
        
        // Clip rounded rectangle for card area
        ctx.beginPath();
        roundRectPath(ctx, cardX, cardY, cardW, cardH, cardRad);
        ctx.closePath();
        ctx.clip();
        
        // Draw blurred background slice inside clipped path (Glassmorphism Blur)
        if (blurVal > 0) {
          ctx.save();
          ctx.filter = `blur(${blurVal * 1.5}px)`; // Scaling blur for high resolution
          ctx.drawImage(bgImg, 0, 0, 1920, 1080);
          ctx.restore();
        }
        
        // Draw card background alpha overlay
        ctx.fillStyle = `rgba(10, 15, 26, ${cardOp})`;
        ctx.fillRect(cardX - 100, cardY - 100, cardW + 200, cardH + 200); // oversized fill to ensure cover
        
        // Draw card subtle inner light glow gradient (reflection)
        const innerGlowGrad = ctx.createRadialGradient(cardX + cardW/2, cardY, 0, cardX + cardW/2, cardY, cardH * 0.7);
        innerGlowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        innerGlowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = innerGlowGrad;
        ctx.fillRect(cardX, cardY, cardW, cardH);
        
        // Remove clip
        ctx.restore();
        
        // Draw Card border edge glow
        ctx.save();
        const borderGlow = slide.style.getPropertyValue('--card-border-glow') || glowColor.value;
        ctx.strokeStyle = borderGlow;
        ctx.lineWidth = 2;
        ctx.shadowColor = borderGlow;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        roundRectPath(ctx, cardX, cardY, cardW, cardH, cardRad);
        ctx.stroke();
        ctx.restore();

        // Draw card technical framing corners
        ctx.save();
        ctx.strokeStyle = borderGlow;
        ctx.lineWidth = 3.5;
        const decSize = 25; // corner lines length
        const decDist = 18; // offset from card edge
        
        // Top-left
        ctx.beginPath();
        ctx.moveTo(cardX + decDist, cardY + decDist + decSize);
        ctx.lineTo(cardX + decDist, cardY + decDist);
        ctx.lineTo(cardX + decDist + decSize, cardY + decDist);
        ctx.stroke();
        
        // Top-right
        ctx.beginPath();
        ctx.moveTo(cardX + cardW - decDist, cardY + decDist + decSize);
        ctx.lineTo(cardX + cardW - decDist, cardY + decDist);
        ctx.lineTo(cardX + cardW - decDist - decSize, cardY + decDist);
        ctx.stroke();
        
        // Bottom-left
        ctx.beginPath();
        ctx.moveTo(cardX + decDist, cardY + cardH - decDist - decSize);
        ctx.lineTo(cardX + decDist, cardY + cardH - decDist);
        ctx.lineTo(cardX + decDist + decSize, cardY + cardH - decDist);
        ctx.stroke();
        
        // Bottom-right
        ctx.beginPath();
        ctx.moveTo(cardX + cardW - decDist, cardY + cardH - decDist - decSize);
        ctx.lineTo(cardX + cardW - decDist, cardY + cardH - decDist);
        ctx.lineTo(cardX + cardW - decDist - decSize, cardY + cardH - decDist);
        ctx.stroke();
        ctx.restore();
        
        // 8. Draw Slide text elements inside card
        ctx.save();
        
        // Typography setup
        const activeFontStr = fontSelect.value;
        const fontName = activeFontStr.split(',')[0].replace(/'/g, ''); // Extract 'Outfit' or 'Syne'
        const activeColor = colorThemes[textColor.value].color;
        const activeGlow = colorThemes[textColor.value].glow;
        const glowFactor = parseFloat(slide.style.getPropertyValue('--title-glow') || textGlow.value);
        
        // Calculate offsets based on actual layout proportions
        const contentCenterX = 960;
        let currentY = cardY + 75; // Starting padding
        
        // 8a. Draw Tagline
        ctx.font = `700 20px "${fontName}", sans-serif`;
        ctx.fillStyle = activeColor;
        ctx.textAlign = 'center';
        ctx.letterSpacing = '6px';
        ctx.shadowColor = activeGlow;
        ctx.shadowBlur = 10;
        ctx.fillText('AI & SUSTAINABILITY INITIATIVE', contentCenterX, currentY);
        ctx.shadowBlur = 0; // reset
        
        // 8b. Draw Title
        currentY += 80;
        const titleTxt = slideTitle.textContent.trim().toUpperCase();
        // Convert dynamic title size (vw) to standard canvas size (base titleSize slider range)
        const tSizeVal = parseFloat(titleSize.value);
        const titlePxSize = Math.round(tSizeVal * 20); // 4.2vw maps to ~84px font size on 1920px canvas
        const spacingEm = parseFloat(titleSpacing.value) * titlePxSize;
        
        ctx.font = `800 ${titlePxSize}px "${fontName}", sans-serif`;
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        
        // Draw title with custom letter spacing and neon shadow emission
        if (glowFactor > 0) {
          ctx.shadowColor = activeGlow;
          ctx.shadowBlur = glowFactor * 12;
        }
        
        if (spacingEm > 0) {
          drawLetterSpacedText(ctx, titleTxt, contentCenterX, currentY, spacingEm);
        } else {
          ctx.fillText(titleTxt, contentCenterX, currentY);
        }
        ctx.shadowBlur = 0; // reset
        
        // 8c. Draw Divider
        currentY += 45;
        const divGrad = ctx.createLinearGradient(contentCenterX - 80, 0, contentCenterX + 80, 0);
        divGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        divGrad.addColorStop(0.5, activeColor);
        divGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = divGrad;
        ctx.fillRect(contentCenterX - 80, currentY, 160, 4);
        
        // 8d. Draw Subtitle
        currentY += 60;
        const subTxt = slideSubtitle.textContent.trim();
        ctx.font = `300 30px "Inter", sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        
        // Wrap subtitle text within boundaries (card width - 160px padding)
        const maxTextW = cardW - 160;
        const subLines = wrapText(ctx, subTxt, maxTextW);
        
        subLines.forEach(line => {
          ctx.fillText(line, contentCenterX, currentY);
          currentY += 45;
        });
        
        // 8e. Draw Metadata row (Presenter and Date)
        // Position metadata strictly near card bottom padding
        const metaY = cardY + cardH - 65;
        const metaPadding = 80;
        
        // Presenter (Left-aligned)
        ctx.textAlign = 'left';
        ctx.font = `700 16px "${fontName}", sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.letterSpacing = '2px';
        ctx.fillText('PRESENTER', cardX + metaPadding, metaY - 24);
        
        ctx.font = `500 24px "${fontName}", sans-serif`;
        ctx.fillStyle = '#ffffff';
        ctx.letterSpacing = '0px';
        ctx.fillText(slidePresenter.textContent.trim(), cardX + metaPadding, metaY + 6);
        
        // Date (Right-aligned)
        ctx.textAlign = 'right';
        ctx.font = `700 16px "${fontName}", sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.letterSpacing = '2px';
        ctx.fillText('PROJECT SCOPE', cardX + cardW - metaPadding, metaY - 24);
        
        ctx.font = `500 24px "${fontName}", sans-serif`;
        ctx.fillStyle = '#ffffff';
        ctx.letterSpacing = '0px';
        ctx.fillText(slideDate.textContent.trim(), cardX + cardW - metaPadding, metaY + 6);
        
        ctx.restore();
      }

      // 9. Download file trigger
      const link = document.createElement('a');
      const filename = inputTitle.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
      link.download = `${filename || 'presentation'}_cover_slide.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();

      // Reset export button state
      btnExport.innerHTML = origHTML;
      btnExport.style.pointerEvents = 'auto';
    };

    bgImg.onerror = () => {
      alert("Failed to load slide background image. Check directory files.");
      btnExport.innerHTML = origHTML;
      btnExport.style.pointerEvents = 'auto';
    };
  });

  // Helper: Draw standard sensor node
  function drawSensorNode(ctx, x, y, color) {
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.35;
    ctx.stroke();
    ctx.globalAlpha = 1.0;
  }

  // Helper: Custom Canvas rounded rectangle paths
  function roundRectPath(ctx, x, y, width, height, radius) {
    if (radius === 0) {
      ctx.rect(x, y, width, height);
      return;
    }
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
  }

  // Helper: Draw Letter Spaced Text on Canvas
  function drawLetterSpacedText(ctx, text, x, y, spacing) {
    const chars = text.split('');
    let totalWidth = 0;
    
    // Calculate total layout width first to center align
    chars.forEach((c) => {
      totalWidth += ctx.measureText(c).width + spacing;
    });
    totalWidth -= spacing; // remove extra spacing from end
    
    let currentX = x - (totalWidth / 2);
    
    chars.forEach((c) => {
      ctx.fillText(c, currentX, y);
      currentX += ctx.measureText(c).width + spacing;
    });
  }

  // Helper: Wrapped line-breaker for canvas subtitles
  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = words[0];
    
    for (let i = 1; i < words.length; i++) {
      const word = words[i];
      const width = ctx.measureText(currentLine + " " + word).width;
      if (width < maxWidth) {
        currentLine += " " + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    lines.push(currentLine);
    return lines;
  }
});
