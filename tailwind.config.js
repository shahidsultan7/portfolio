// Build: npx tailwindcss@3.4.17 -i tailwind.input.css -o tailwind.css --minify
// Re-run after adding new Tailwind classes to any page.
module.exports = {
    content: ['./*.html', './script.js'],
    theme: {
        extend: {
            colors: {
                'primary-blue': '#0089ad',   // readable cyan for text on white (#00CFFF is too light)
                'secondary-blue': '#007b99',
                'light-blue': '#e0f7fd'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif']
            }
        }
    }
};
