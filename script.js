document.addEventListener('DOMContentLoaded', function() {
    // Page elements
    const loginPage = document.getElementById('loginPage');
    const signupPage = document.getElementById('signupPage');
    const uploadPage = document.getElementById('uploadPage');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const uploadForm = document.getElementById('uploadForm');
    
    // File upload elements
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    const continueBtn = document.getElementById('continueToUpload');

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                this.textContent = '👁️';
            } else {
                input.type = 'password';
                this.textContent = '👁️';
            }
        });
    });
    
    // Switch between pages
    document.querySelectorAll('.page-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            switchPage(targetPage);
        });
    });

    function switchPage(targetPage) {
        document.querySelectorAll('.form-page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(targetPage).classList.add('active');
    }
    
    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        console.log('Login attempt:', { email, password });
        alert('Login would connect to backend in production');
    });
    
    // Signup form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect all form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            height: document.getElementById('height').value,
            weight: document.getElementById('weight').value,
            ethnicity: document.getElementById('ethnicity').value,
            bloodType: document.getElementById('bloodType').value,
            sexAtBirth: document.getElementById('sexAtBirth').value
        };
        
        // Validate all required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'height', 'weight', 'ethnicity', 'bloodType', 'sexAtBirth'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!formData[field]) {
                isValid = false;
                const input = document.getElementById(field);
                input.style.borderColor = 'var(--error)';
            }
        });
        
        if (!isValid) {
            alert('Please fill in all required fields');
            return;
        }
        
        console.log('Signup data:', formData);
        
        // Store data temporarily (in real app, send to backend)
        sessionStorage.setItem('userData', JSON.stringify(formData));
        
        // Proceed to upload page
        switchPage('uploadPage');
    });
    
    // Upload form submission
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (fileInput.files.length === 0) {
            alert('Please upload at least one file');
            return;
        }
        
        console.log('Files to analyze:', fileInput.files);
        
        // Show processing message
        filePreview.innerHTML = '<div class="processing">Analyzing reports... (This would connect to backend in production)</div>';
        
        // In a real app, you would send files to backend here
        setTimeout(() => {
            alert('Analysis complete! (Demo)');
        }, 2000);
    });
    
    // File upload handling
    fileInput.addEventListener('change', handleFiles);
    
    // Drag and drop functionality
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });
    
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });
    
    dropZone.addEventListener('drop', handleDrop, false);
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    function highlight() {
        dropZone.classList.add('highlight');
    }
    
    function unhighlight() {
        dropZone.classList.remove('highlight');
    }
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        fileInput.files = files;
        handleFiles();
    }
    
    function handleFiles() {
        filePreview.innerHTML = '';
        
        if (fileInput.files.length === 0) {
            filePreview.innerHTML = '<p class="small">No files selected</p>';
            return;
        }
        
        for (let i = 0; i < fileInput.files.length; i++) {
            const file = fileInput.files[i];
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            const fileName = document.createElement('span');
            fileName.className = 'file-name';
            fileName.textContent = file.name;
            
            const fileSize = document.createElement('span');
            fileSize.className = 'small';
            fileSize.textContent = formatFileSize(file.size);
            
            const fileInfo = document.createElement('div');
            fileInfo.appendChild(fileName);
            fileInfo.appendChild(fileSize);
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-file';
            removeBtn.textContent = '×';
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                fileItem.remove();
                // Note: For production, implement proper file removal from FileList
            });
            
            fileItem.appendChild(fileInfo);
            fileItem.appendChild(removeBtn);
            filePreview.appendChild(fileItem);
        }
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }
});