

function renderCV(data = cvData) {
    // Labels (fallback to Portuguese if not present in data)
    const labels = data.labels || {
        summary: "Resumo",
        experience: "Experiência",
        education: "Formação",
        skills: "Competências",
        languages: "Idiomas"
    };

    // Update section titles
    const summaryTitle = document.querySelector('.summary h2');
    if (summaryTitle) summaryTitle.textContent = labels.summary;
    const expTitle = document.querySelector('.experience h2');
    if (expTitle) expTitle.textContent = labels.experience;
    const eduTitle = document.querySelector('.education h2');
    if (eduTitle) eduTitle.textContent = labels.education;
    const skillsTitle = document.querySelector('.skills h2');
    if (skillsTitle) skillsTitle.textContent = labels.skills;
    const langTitle = document.querySelector('.languages h2');
    if (langTitle) langTitle.textContent = labels.languages;

    // Basic Personal Info
    document.getElementById('user-name').textContent = data.personalInfo.name;
    document.getElementById('user-role').textContent = data.personalInfo.role;
    document.getElementById('user-contact').innerHTML = `
        ${data.personalInfo.phone} | ${data.personalInfo.email}<br>
        GitHub: <a href="${data.personalInfo.githubUrl}" target="_blank">${data.personalInfo.github}</a>
    `;

    // Summary
    document.getElementById('summary-content').textContent = data.summary;

    // Experience
    const experienceContainer = document.getElementById('experience-list');
    experienceContainer.innerHTML = data.experiences.map(exp => `
        <div class="company">
            <h3><span>${exp.company}</span> <span>${exp.period}</span></h3>
            ${exp.roles.map(role => `
                <div class="job-role">
                    <h4>${role.title}</h4>
                    <ul>
                        ${role.responsibilities.map(res => `<li>• ${res}</li>`).join('')}
                    </ul>
                </div>
            `).join('')}
        </div>
    `).join('');

    // Education
    const educationContainer = document.getElementById('education-list');
    educationContainer.innerHTML = data.education.map(edu => `
        <li>• <strong>${edu.degree}</strong>, ${edu.institution}, ${edu.year}</li>
    `).join('');

    // Skills
    const skillsContainer = document.getElementById('skills-list');
    skillsContainer.innerHTML = data.skills.map(skill => `
        <li>• <strong>${skill.category}:</strong> ${skill.items.join(', ')}</li>
    `).join('');

    // Languages
    const languagesContainer = document.getElementById('languages-list');
    languagesContainer.innerHTML = data.languages.map(lang => `
        <li>• <strong>${lang.language}:</strong> ${lang.level}</li>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderCV(); // Renders Portuguese by default

    document.getElementById('download-pdf').addEventListener('click', () => {
        // Ensure it's in Portuguese before printing
        renderCV(cvData);
        window.print();
    });

    document.getElementById('download-pdf-en').addEventListener('click', () => {
        // Render English
        renderCV(cvDataEn);
        
        // Small delay to ensure DOM is updated before print dialog
        setTimeout(() => {
            window.print();
            
            // Revert back to Portuguese after printing
            renderCV(cvData);
        }, 100);
    });
});
