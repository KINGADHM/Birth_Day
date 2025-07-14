  //<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js"></script>
    // إنشاء النجوم
    function createStars() {
      const starsContainer = document.getElementById('stars');
      const starCount = 100;
      
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // خصائص عشوائية للنجوم
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}%`;
        star.style.top = `${posY}%`;
        star.style.setProperty('--duration', `${duration}s`);
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
      }
    }
    
    // إنشاء القلوب الطائرة
    function createFloatingHearts() {
      const heartsContainer = document.getElementById('hearts');
      const heartCount = 20;
      
      for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤';
        
        // خصائص عشوائية للقلوب
        const size = Math.random() * 1 + 0.5;
        const posX = Math.random() * 100;
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 10;
        
        heart.style.fontSize = `${size}em`;
        heart.style.left = `${posX}%`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;
        
        heartsContainer.appendChild(heart);
      }
    }
    
    // الاسم ثابت ولا يمكن تغييره
    document.getElementById('name').textContent = "أدهم";
    
    // تهنئة تظهر بعد قليل
    setTimeout(() => {
      document.getElementById("wish").style.opacity = 1;
    }, 3000);
    
    // إدارة الصوت
    const audio = document.getElementById('bgAudio');
    const musicBtn = document.getElementById('music-btn');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', function() {
      if (isPlaying) {
        audio.pause();
        musicBtn.innerHTML = '<i class="fas fa-music"></i> تشغيل الموسيقى';
      } else {
        audio.play().catch(e => console.log("تشغيل الصوت يتطلب تفاعل المستخدم"));
        musicBtn.innerHTML = '<i class="fas fa-pause"></i> إيقاف الموسيقى';
      }
      isPlaying = !isPlaying;
    });
    
   
    // ألعاب نارية (Confetti)
    function startConfetti() {
      const duration = 5 * 1000;
      const end = Date.now() + duration;
      const particleCount = window.innerWidth < 600 ? 2 : 3;
      
      (function frame() {
        confetti({
          particleCount: particleCount,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: particleCount,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
        
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
    
    // إعادة تشغيل الرسوم المتحركة
    function resetAnimations() {
      // إعادة طبقات الكعكة
      const layers = document.querySelectorAll('.layer');
      layers.forEach(layer => {
        layer.style.animation = 'none';
        void layer.offsetWidth; // إعادة التدفق
        layer.style.animation = null;
      });
      
      // إعادة الشمعة
      const candle = document.getElementById('candle');
      candle.style.animation = 'none';
      void candle.offsetWidth;
      candle.style.animation = null;
      
      // إعادة إخفاء التهنئة
      const wish = document.getElementById('wish');
      wish.style.opacity = '0';
      setTimeout(() => {
        wish.style.opacity = '1';
      }, 1000);
      
      // إطلاق الألعاب النارية
      startConfetti();
    }
    
    // زر إعادة التشغيل
    document.getElementById('reset-btn').addEventListener('click', resetAnimations);
    
    // بدء الألعاب النارية عند التحميل
    setTimeout(startConfetti, 1000);
    
    // إنشاء النجوم والقلوب
    createStars();
    createFloatingHearts();
    
    // إضافة تأثيرات عشوائية للنجوم
    setInterval(() => {
      const stars = document.querySelectorAll('.star');
      stars.forEach(star => {
        star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
      });
    }, 5000);