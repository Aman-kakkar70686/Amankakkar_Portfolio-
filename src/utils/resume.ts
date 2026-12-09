import { PORTFOLIO_DATA } from '../data/portfolioData';

export function downloadResume(): void {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Aman Kakkar — Résumé</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 800px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0; font-size: 28px; color: #0D4A3E; }
    .subtitle { font-size: 14px; color: #4B5563; margin-top: 4px; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.12em; color: #0D4A3E; border-bottom: 1px solid #E5E7EB; padding-bottom: 4px; margin-top: 26px; }
    h3 { font-size: 15px; margin: 12px 0 2px; }
    .meta { font-size: 12px; color: #6B7280; }
    ul { margin: 6px 0 12px; padding-left: 18px; font-size: 14px; color: #374151; }
    li { margin-bottom: 4px; }
    p { font-size: 14px; color: #374151; margin: 6px 0; }
    .tags { font-size: 13px; color: #374151; }
  </style>
</head>
<body>
  <h1>${PORTFOLIO_DATA.name}</h1>
  <div class="subtitle">${PORTFOLIO_DATA.eyebrow}</div>
  <p>${PORTFOLIO_DATA.bio}</p>

  <h2>Experience</h2>
  ${PORTFOLIO_DATA.experiences
    .map(
      (exp) => `
    <h3>${exp.role} · ${exp.company}</h3>
    <div class="meta">${exp.period}</div>
    <ul>${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
  `
    )
    .join('')}

  <h2>Selected Projects</h2>
  ${PORTFOLIO_DATA.projects
    .map(
      (proj) => `
    <h3>${proj.title} <span class="meta">(${proj.badge})</span></h3>
    <p>${proj.description}</p>
    <ul>${proj.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
  `
    )
    .join('')}

  <h2>Education</h2>
  ${PORTFOLIO_DATA.about.education
    .map(
      (edu) => `
    <h3>${edu.degree}</h3>
    <div class="meta">${edu.institution} · ${edu.period}</div>
  `
    )
    .join('')}

  <h2>Areas of Practice</h2>
  <p class="tags">${PORTFOLIO_DATA.about.skills.join(' · ')}</p>

  <h2>Certificates &amp; Research</h2>
  <ul>
    ${PORTFOLIO_DATA.about.certificates.map((c) => `<li>${c}</li>`).join('')}
    <li>Research &amp; Writing: ${PORTFOLIO_DATA.about.researchTitle}</li>
  </ul>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Aman_Kakkar_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
