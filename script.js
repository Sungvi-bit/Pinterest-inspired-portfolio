// Locate visual switcher interface node
const themeToggleBtn = document.getElementById('theme-toggle');

// Register theme flip events dynamically
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = "LIGHT ARCHIVE";
    } else {
        themeToggleBtn.textContent = "DARK ARCHIVE";
    }
});