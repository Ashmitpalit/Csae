// Simple policy list functionality
document.addEventListener('DOMContentLoaded', function () {
    // Add hover effects to policy items
    const policyItems = document.querySelectorAll('.policy-item');

    policyItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add click functionality to policy categories
    const policyCategories = document.querySelectorAll('.policy-category h3');

    policyCategories.forEach(category => {
        category.addEventListener('click', function () {
            const categoryContent = this.nextElementSibling;
            const allItems = document.querySelectorAll('.policy-item');

            // Toggle visibility of all policy items
            allItems.forEach(item => {
                if (item.style.display === 'none') {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });

            // Show only items from clicked category
            if (categoryContent) {
                const items = categoryContent.querySelectorAll('.policy-item');
                items.forEach(item => {
                    item.style.display = 'block';
                });
            }
        });

        // Add cursor pointer to indicate clickable
        category.style.cursor = 'pointer';
    });

    // Emergency contact highlighting
    const emergencyContacts = document.querySelectorAll('.emergency-contact');

    emergencyContacts.forEach(contact => {
        contact.addEventListener('click', function () {
            // Add temporary highlight effect
            this.style.background = '#ff6b6b';
            this.style.color = 'white';

            // Reset after 2 seconds
            setTimeout(() => {
                this.style.background = 'white';
                this.style.color = '#333';
            }, 2000);
        });

        // Add cursor pointer
        contact.style.cursor = 'pointer';
    });

    // Add smooth scrolling for better user experience
    document.documentElement.style.scrollBehavior = 'smooth';
});
