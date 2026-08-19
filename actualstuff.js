window.addEventListener('load', () => {
    const header = document.querySelector('header');
    if (header) {
        header.innerText = 'Actually Good Canvas';
        header.style.backgroundColor = '#d64e4eff';
        header.style.color = '#000000ff';
    }


    console.log('Actually Good Canvas extension loaded');
});

const isDashboard = window.location.pathname === '/' || window.location.pathname === '/dashboard';
const urlParams = new URLSearchParams(window.location.search);
const showNormalCanvas = urlParams.get('default') === 'true';


if (isDashboard && !showNormalCanvas) {
    const style = document.createElement('style');
  style.innerHTML = '#application { display: none !important; }';
  document.head.appendChild(style);
  window.addEventListener('DOMContentLoaded', () => {
  });
}


async function initCustomDashboard() {
    
    
    try {
        const response = await fetch(chrome.runtime.getURL('custom_dashboard.html'));
        const classData = await response.text();
        const myClasses = classData.slice(0, 5);

const dashboardHtml = `
      <div id="custom-clean-dashboard">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <h1 style="font-size: 2.5rem; font-weight: 700; color: #0f172a; margin:0;">My Dashboard</h1>
          <button id="go-back-canvas-btn" class="back-btn">Go to Default Canvas</button>
        </div>
        <div class="courses-grid">
          ${myFiveCourses.map(course => {
            const grade = course.currentScore !== undefined ? `${Math.round(course.currentScore)}%` : 'N/A';
            return `
              <div class="course-card">
                <h2 class="course-title">${course.originalName || course.shortName}</h2>
                <p class="course-grade">${grade}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.body.innerHTML = dashboardHtml;

    document.getElementById('go-back-canvas-btn').addEventListener('click', () => {
      window.location.href = window.location.origin + window.location.pathname + '?default=true';
    });

 } catch (error) {
    console.error("Failed to build clean dashboard:", error);
    const app = document.getElementById('application');
    if (app) app.style.setProperty('display', 'block', 'important');
  }
}