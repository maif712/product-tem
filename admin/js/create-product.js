// create-product.js
document.addEventListener('DOMContentLoaded', function(){
    // File input and drag-and-drop functionality
    const dropArea = document.getElementById('dropArea');
    const fileInput = document.getElementById('fileInput');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const dropText = document.getElementById('dropText');
    
    // Handle file selection
    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });
    
    // Handle drag and drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
        dropArea.classList.add('drag-over');
    }
    
    function unhighlight() {
        dropArea.classList.remove('drag-over');
    }
    
    // Handle dropped files
    dropArea.addEventListener('drop', function(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });
    
    // Process selected files
    function handleFiles(files) {
        if (files.length === 0) return;
        
        // Remove existing image if present
        const existingPreview = imagePreviewContainer.querySelector('.image-preview');
        if (existingPreview) {
            existingPreview.remove();
        }
        
        const file = files[0]; // Only take the first file
        
        if (!file.type.match('image.*')) {
            alert('Please select an image file');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('div');
            img.className = 'image-preview';
            
            const imgElement = document.createElement('img');
            imgElement.src = e.target.result;
            imgElement.alt = file.name;
            
            const removeBtn = document.createElement('div');
            removeBtn.className = 'remove-image';
            removeBtn.innerHTML = '<i class="fas fa-times"></i>';
            removeBtn.addEventListener('click', function() {
                img.remove();
                dropText.textContent = 'Drag & drop an image here or click to browse';
            });
            
            img.appendChild(imgElement);
            img.appendChild(removeBtn);
            imagePreviewContainer.appendChild(img);
            
            dropText.textContent = 'Image selected. Drag & drop another to replace.';
        }
        
        reader.readAsDataURL(file);
    }
    
    // Form submission
    const form = document.querySelector('.product-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const price = document.getElementById('price').value;
        const quantity = document.getElementById('quantity').value;
        const rating = document.getElementById('rating').value;
        const category = document.getElementById('category').value;
        const inStock = document.getElementById('inStock').checked;
        const featured = document.getElementById('featured').checked;
        
        // Validation
        if (!title || !description || !price || !quantity || !category) {
            alert('Please fill in all required fields');
            return;
        }
        
    });
})