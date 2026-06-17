
            const iconBox = document.querySelectorAll('.icon_box');
            const projectDim = document.querySelector('.project_dim');
            const projectModal = document.querySelectorAll('.project_detail_modal');
            const closeBtn = document.querySelectorAll('.project_close_btn');

            iconBox.forEach(item => {

                item.addEventListener('click', () => {

                    const modalId = item.dataset.modal;
                    const targetModal = document.getElementById(modalId);

                    projectDim.classList.add('active');
                    targetModal.classList.add('active');

                    document.body.style.overflow = 'hidden';
                });

            });

            function closeProjectModal() {

                projectDim.classList.remove('active');

                projectModal.forEach(modal => {
                    modal.classList.remove('active');
                });

                document.body.style.overflow = '';
            }

            closeBtn.forEach(btn => {
                btn.addEventListener('click', closeProjectModal);
            });

            projectDim.addEventListener('click', closeProjectModal);


            const typingElement = document.querySelector('.personality_typing');

            const typingText = `seonyoo.personality {
                attitude: active, initiative;
                mind: open;
                state: positive;
            }`;

            let index = 0;
            let isDeleting = false;


            /* ========================================= */
            /* typing animation */
            /* ========================================= */
            function typingLoop() {

                if (!isDeleting) {
                    typingElement.textContent = typingText.slice(0, index++);
                    if (index > typingText.length) {
                        isDeleting = true;
                        setTimeout(typingLoop, 3000);
                        return;
                    }
                } else {
                    typingElement.textContent = typingText.slice(0, index--);
                    if (index < 0) {
                        isDeleting = false;
                    }
                }

                const speed = isDeleting ? 30 : 60;
                setTimeout(typingLoop, speed);
            }
            typingLoop();

            /* ========================================= */
            /* main eyebrow typing */
            /* ========================================= */

            const eyebrowTyping = document.querySelector('.typing_eyebrow');

            const eyebrowText = "Let me show you";

            let eyebrowIndex = 0;

            function eyebrowTypingLoop() {

                if (eyebrowIndex <= eyebrowText.length) {

                    eyebrowTyping.textContent =
                        eyebrowText.slice(0, eyebrowIndex);

                    eyebrowIndex++;

                    setTimeout(eyebrowTypingLoop, 110);
                }

            }

            /* ========================================= */
            /* splash → start animation */
            /* ========================================= */

            window.addEventListener('load', () => {

                setTimeout(() => {

                    document.body.classList.add('start_animation');

                    eyebrowTypingLoop();

                }, 2200);

            });

            /* ========================================= */
            /* showReceipt */
            /* ========================================= */

            const receiptBox = document.querySelector('.about_me_receipt_img_box');

            const observer = new IntersectionObserver(

                (entries) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            receiptBox.classList.add('show');

                        }

                    });

                },

                {
                    threshold: 0.3
                }

            );

            observer.observe(receiptBox);
