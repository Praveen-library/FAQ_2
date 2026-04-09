document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        // Set initial max-height for open items
        if (item.classList.contains('open')) {
            answer.style.maxHeight = answer.scrollHeight + 40 + 'px'; // +40 for some padding allowance
        }

        questionBtn.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all other items (optional: remove this section if you want multiple items open at once)
            /*
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('open')) {
                    otherItem.classList.remove('open');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
            */

            // Toggle current item
            if (isOpen) {
                item.classList.remove('open');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
            }
        });
    });
});
