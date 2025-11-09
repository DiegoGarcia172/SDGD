const pdfObject = document.getElementById('pdfObject');
    const zoomRange = document.getElementById('zoomRange');
    const zoomLabel = document.getElementById('zoomLabel');
    const zoomIn = document.getElementById('zoomIn');
    const zoomOut = document.getElementById('zoomOut');
    const rotateBtn = document.getElementById('rotateBtn');
    const fitBtn = document.getElementById('fitBtn');
    const printBtn = document.getElementById('printBtn');

    let scale = 1; 
    let rotate = 0;

    function applyTransform(){
      pdfObject.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
    }

    zoomRange.addEventListener('input', (e)=>{
      const v = Number(e.target.value);
      scale = v/100;
      zoomLabel.textContent = v + '%';
      applyTransform();
    });

    zoomIn.addEventListener('click', ()=>{
      let v = Math.min(Number(zoomRange.value) + 10, 200);
      zoomRange.value = v; zoomRange.dispatchEvent(new Event('input'));
    });
    zoomOut.addEventListener('click', ()=>{
      let v = Math.max(Number(zoomRange.value) - 10, 50);
      zoomRange.value = v; zoomRange.dispatchEvent(new Event('input'));
    });

    rotateBtn.addEventListener('click', ()=>{
      rotate = (rotate + 90) % 360; applyTransform();
    });

    fitBtn.addEventListener('click', ()=>{
      zoomRange.value = 100; zoomRange.dispatchEvent(new Event('input'));
      rotate = 0; applyTransform();
      const wrap = document.querySelector('.pdf-stage'); wrap.scrollTop = 0; wrap.scrollLeft = 0;
    });

    printBtn.addEventListener('click', ()=>{
      try {
        if (pdfObject.contentWindow && pdfObject.contentWindow.print) {
          pdfObject.contentWindow.print();
        } else {
          window.open('prueba.pdf', '_blank');
        }
      } catch (err){
        window.open('prueba.pdf', '_blank');
      }
    });

    document.addEventListener('keydown', (e)=>{
      if(e.key === '+') zoomIn.click();
      if(e.key === '-') zoomOut.click();
      if(e.key === 'r') rotateBtn.click();
    });

    applyTransform();
    zoomLabel.textContent = zoomRange.value + '%';