let seconds = 0, running = false, handle = null, water = 1250, steps = 6420;
    const workouts = [
      { title: 'Tempo Run · 5.2 km', time: '24 min' },
      { title: 'Core Mobility Circuit', time: '15 min' }
    ];

    function formatTime(s) {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      return m + ':' + sec;
    }

    function toggleTimer() {
      running = !running;
      document.getElementById('toggleBtn').textContent = running ? 'Pause' : 'Resume';
      if (running) {
        handle = setInterval(() => {
          seconds++;
          document.getElementById('timer').textContent = formatTime(seconds);
        }, 1000);
      } else {
        clearInterval(handle);
      }
    }

    function resetTimer() {
      running = false;
      clearInterval(handle);
      seconds = 0;
      document.getElementById('timer').textContent = '00:00';
      document.getElementById('toggleBtn').textContent = 'Start Session';
    }

    function addWater() {
      water += 250;
      document.getElementById('waterVal').textContent = water.toLocaleString() + ' ml';
    }

    function addSteps() {
      steps += 500;
      document.getElementById('stepsVal').textContent = steps.toLocaleString();
    }

    function logWorkout() {
      workouts.unshift({ title: 'Logged Interval · ' + formatTime(seconds), time: 'Just now' });
      renderLogs();
    }

    function renderLogs() {
      document.getElementById('logs').innerHTML = workouts.slice(0, 4).map(w => `
        <div class="log-item">
          <span>${w.title}</span>
          <span style="color:var(--muted);font-size:0.8rem;">${w.time}</span>
        </div>
      `).join('');
    }

    function setTab(btn) {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    renderLogs();