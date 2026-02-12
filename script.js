const openBtn = document.getElementById('open-drawer');
const closeBtn = document.getElementById('close-drawer');
const drawer = document.getElementById('side-drawer');
const overlay = document.getElementById('drawer-overlay');

function toggleDrawer(isOpen) {
    if (isOpen) {
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.add('opacity-100');
            drawer.classList.remove('translate-x-full');
        }, 10);
    } else {
        overlay.classList.remove('opacity-100');
        drawer.classList.add('translate-x-full');
        setTimeout(() => overlay.classList.add('hidden'), 300);
    }
}

openBtn.addEventListener('click', () => toggleDrawer(true));
closeBtn.addEventListener('click', () => toggleDrawer(false));
overlay.addEventListener('click', () => toggleDrawer(false));


const videoBtn = document.getElementById("videoBtn");
const iconWrapper = document.getElementById("iconWrapper");

let isPlaying = false;

videoBtn.addEventListener("click", () => {
    if (!isPlaying) {
        // Change to Pause Icon
        iconWrapper.innerHTML = `
                <svg width="14" height="23" viewBox="0 0 14 23" fill="none" xmlns="http://www.w3.org/2000/svg" class="size-6 group-hover:size-8 transition-all">
                    <rect width="5" height="23" rx="1" fill="#131316"/>
                    <rect x="9" width="5" height="23" rx="1" fill="#131316"/>
                </svg>
            `;
    } else {
        // Change back to Play Icon
        iconWrapper.innerHTML = `
                <svg width="19" height="23" viewBox="0 0 19 23" fill="none" class="size-6 group-hover:size-8 transition-all ml-2"
                    class="size-6 group-hover:size-8 transition-all"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M1.53399 22.2184C0.868123 22.639 0 22.1605 0 21.3729V1.00158C0 0.214029 0.868124 -0.264455 1.53399 0.156093L17.6613 10.3418C18.2827 10.7342 18.2827 11.6403 17.6613 12.0327L1.53399 22.2184Z"
                        fill="currentColor" />
                </svg>
            `;
    }

    isPlaying = !isPlaying;
});


function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    const icon = button.querySelector('.icon');

    // Toggle hidden state
    const isHidden = answer.classList.contains('hidden');

    // Close all others (Optional: comment out if you want multiple open)
    document.querySelectorAll('.faq-answer').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.icon').forEach(i => i.textContent = '+');

    if (isHidden) {
        answer.classList.remove('hidden');
        icon.textContent = '×';
    } else {
        answer.classList.add('hidden');
        icon.textContent = '+';
    }
}

function filterFAQ(category) {
    const items = document.querySelectorAll('.faq-item');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update button styles
    buttons.forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('bg-[#4891FF]', 'text-white');
            btn.classList.remove('text-[#131316]', 'hover:bg-[#DBE7F9]', 'hover:text-[#131316]');
        } else {
            btn.classList.remove('bg-[#4891FF]', 'text-white');
            btn.classList.add('text-[#131316]', 'hover:bg-[#DBE7F9]', 'hover:text-[#131316]');
        }
    });

    // Show / Hide FAQ items
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}
