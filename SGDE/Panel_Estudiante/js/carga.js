const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const docType = document.getElementById('docType');
    const submitBtn = document.getElementById('submitBtn');
    const removeBtn = document.getElementById('removeBtn');
    const fileInfo = document.getElementById('fileInfo');
    const fileNameEl = document.getElementById('fileName');
    const fileSizeEl = document.getElementById('fileSize');
    const fileThumb = document.getElementById('fileThumb');
    const progressArea = document.getElementById('progressArea');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const message = document.getElementById('message');

    let currentFile = null;

    function formatBytes(bytes, decimals = 2){
      if(bytes===0)return '0 Bytes';
      const k = 1024; const dm = decimals<0?0:decimals; const sizes=['Bytes','KB','MB','GB'];
      const i = Math.floor(Math.log(bytes)/Math.log(k));
      return parseFloat((bytes/Math.pow(k,i)).toFixed(dm)) + ' ' + sizes[i];
    }

    function resetState(){
      currentFile = null;
      fileInput.value = '';
      fileInfo.style.display = 'none';
      progressArea.style.display = 'none';
      progressBar.style.width = '0%';
      progressBar.style.background = '';
      progressText.textContent = 'Preparado';
      message.style.display = 'none';
      submitBtn.disabled = true;
    }

    function updateFormState(){
      submitBtn.disabled = !(currentFile && docType.value !== '');
    }

    function showFile(file){
      currentFile = file;
      const validTypes = ['application/pdf','image/jpeg','image/jpg'];
      if(!validTypes.includes(file.type) || file.size > 5*1024*1024){
        showMessage('Archivo no válido. Usa PDF o JPG menor a 5 MB', true);
        resetState();
        return;
      }

      fileInfo.style.display = 'flex';
      fileNameEl.textContent = file.name;
      fileSizeEl.textContent = formatBytes(file.size);

      if(file.type === 'application/pdf'){
        fileThumb.innerHTML = '<i class="fas fa-file-pdf"></i>';
      } else if(file.type.startsWith('image/')){
        const reader = new FileReader();
        reader.onload = (e)=>{
          fileThumb.style.backgroundImage = `url(${e.target.result})`;
          fileThumb.style.backgroundSize = 'cover';
          fileThumb.style.display = 'block';
          fileThumb.innerHTML = '';
        };
        reader.readAsDataURL(file);
      }

      updateFormState();
    }

    function showMessage(text, isError=false){
      message.style.display = 'block';
      message.style.color = isError? 'var(--danger)' : 'var(--success)';
      message.textContent = text;
    }

    fileInput.addEventListener('change', e=>{
      if(e.target.files && e.target.files.length) showFile(e.target.files[0]);
    });

    ['dragenter','dragover'].forEach(ev=>{
      dropZone.addEventListener(ev, (e)=>{ e.preventDefault(); dropZone.classList.add('drag-active'); });
    });
    ['dragleave','drop'].forEach(ev=>{
      dropZone.addEventListener(ev, (e)=>{ e.preventDefault(); dropZone.classList.remove('drag-active');
        if(ev === 'drop' && e.dataTransfer.files && e.dataTransfer.files.length){ showFile(e.dataTransfer.files[0]); }
      });
    });

    removeBtn && removeBtn.addEventListener('click', resetState);

    docType.addEventListener('change', updateFormState);

    document.getElementById('cancelBtn').addEventListener('click', ()=>{
      resetState();
    });

    document.getElementById('uploadForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      if(!currentFile || docType.value === ''){ showMessage('Selecciona documento y archivo', true); return; }

      submitBtn.disabled = true;
      progressArea.style.display = 'block';
      progressText.textContent = 'Subiendo 0%';
      progressBar.style.width = '0%';

      let progress = 0;
      const tick = setInterval(()=>{
        progress += Math.floor(Math.random()*15)+8;
        if(progress>=100){ progress=100; clearInterval(tick);
          progressBar.style.width = '100%';
          progressText.textContent = '¡Subida completa!';
          progressBar.style.background = 'linear-gradient(90deg, #2ecc71, #1fa65a)';
          showMessage('Documento enviado a revisión');
          setTimeout(()=>{ window.location.href = 'panel_estudiante.html'; }, 1400);
        } else {
          progressBar.style.width = progress+'%';
          progressText.textContent = 'Subiendo '+progress+'%';
        }
      }, 250);

    });
    dropZone.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); fileInput.click(); } });
    resetState();