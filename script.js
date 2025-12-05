 function scrollToSection(id) {
            document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
        }

        function showModal(instrument) {
            const modal = document.getElementById('modal');
            const title = document.getElementById('modalTitle');
            const content = document.getElementById('modalContent');
            
            const info = {
                'Piano': 'Our piano program covers classical technique, sight reading, music theory, and contemporary styles. Perfect for beginners through advanced students.',
                'Guitar': 'Learn chords, scales, fingerpicking, and strumming techniques. We teach acoustic, electric, and bass guitar in various styles.',
                'Violin': 'Develop proper posture, bowing technique, and intonation. Our program includes solo and ensemble playing opportunities.',
                'Drums': 'Master essential rhythms, rudiments, and coordination. Includes rock, jazz, latin, and funk styles with performance techniques.',
                'Voice': 'Improve breath control, pitch accuracy, and vocal range. Includes performance coaching and microphone technique.',
                'Theory': 'Learn harmony, composition, ear training, and analysis. Essential knowledge for any serious musician.'
            };
            
            title.textContent = instrument + ' Lessons';
            content.textContent = info[instrument];
            modal.style.display = 'block';
        }

        function closeModal(event) {
            const modal = document.getElementById('modal');
            if (event && event.target.className === 'modal-content') return;
            modal.style.display = 'none';
        }

        function handleSubmit(event) {
            event.preventDefault();
            alert('Thank you for your interest! We will contact you soon to schedule your free trial lesson.');
            event.target.reset();
        }

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.course-card, .feature-item').forEach(el => {
            observer.observe(el);
        });