document.addEventListener('DOMContentLoaded', () => {
    // Buttons
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const templateSelect = document.getElementById('templateSelect');
    
    // Add section buttons
    const addEducationBtn = document.getElementById('addEducationBtn');
    const addExperienceBtn = document.getElementById('addExperienceBtn');
    const addProjectBtn = document.getElementById('addProjectBtn');
    
    // Sections
    const educationSection = document.getElementById('education-section');
    const experienceSection = document.getElementById('experience-section');
    const projectSection = document.getElementById('project-section');
    
    let photoDataUrl = '';
    // Handle Photo Upload
    document.getElementById('photoF').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                photoDataUrl = e.target.result;
            }
            reader.readAsDataURL(file);
        }
    });
    // Add new Education Entry
    addEducationBtn.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'education-entry item-entry mb-3 border p-3 rounded position-relative';
        div.innerHTML = `
            <button type="button" class="btn-close position-absolute top-0 end-0 m-2 remove-btn" aria-label="Close"></button>
            <input type="text" class="form-control mb-2 edu-degree" placeholder="Degree / Course">
            <input type="text" class="form-control mb-2 edu-school" placeholder="School / University">
            <div class="row">
                <div class="col-6"><input type="text" class="form-control edu-start" placeholder="Start Year"></div>
                <div class="col-6"><input type="text" class="form-control edu-end" placeholder="End Year"></div>
            </div>
        `;
        educationSection.appendChild(div);
        attachRemoveEvent(div.querySelector('.remove-btn'));
    });
    // Add new Experience Entry
    addExperienceBtn.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'experience-entry item-entry mb-3 border p-3 rounded position-relative';
        div.innerHTML = `
            <button type="button" class="btn-close position-absolute top-0 end-0 m-2 remove-btn" aria-label="Close"></button>
            <input type="text" class="form-control mb-2 exp-title" placeholder="Job Title">
            <input type="text" class="form-control mb-2 exp-company" placeholder="Company Name">
            <div class="row mb-2">
                <div class="col-6"><input type="text" class="form-control exp-start" placeholder="Start Date"></div>
                <div class="col-6"><input type="text" class="form-control exp-end" placeholder="End Date"></div>
            </div>
            <textarea class="form-control exp-desc" rows="2" placeholder="Job description / responsibilities"></textarea>
        `;
        experienceSection.appendChild(div);
        attachRemoveEvent(div.querySelector('.remove-btn'));
    });
    // Add new Project Entry
    addProjectBtn.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'project-entry item-entry mb-3 border p-3 rounded position-relative';
        div.innerHTML = `
            <button type="button" class="btn-close position-absolute top-0 end-0 m-2 remove-btn" aria-label="Close"></button>
            <input type="text" class="form-control mb-2 proj-title" placeholder="Project Title">
            <textarea class="form-control proj-desc" rows="2" placeholder="Project Description"></textarea>
        `;
        projectSection.appendChild(div);
        attachRemoveEvent(div.querySelector('.remove-btn'));
    });
    function attachRemoveEvent(btn) {
        btn.addEventListener('click', function() {
            this.parentElement.remove();
        });
    }
    // Attach remove event to initial buttons
    document.querySelectorAll('.remove-btn').forEach(btn => attachRemoveEvent(btn));
    // Change Template Setup
    templateSelect.addEventListener('change', (e) => {
        const doc = document.getElementById('cv-document');
        doc.className = 'cv-document ' + e.target.value;
        generateCV();
    });
    // Reset Form
    resetBtn.addEventListener('click', () => {
        document.getElementById('cv-form').reset();
        photoDataUrl = '';
        document.getElementById('cv-document').innerHTML = `
            <div class="empty-state text-center p-5 text-muted h-100 d-flex flex-column justify-content-center align-items-center">
                <i class="fas fa-file-invoice fa-5x mb-4 text-light-gray opacity-50"></i>
                <h3 class="fw-light">Your CV Preview</h3>
                <p class="text-secondary">Fill the form and click "Generate CV" to see your customized preview here.</p>
            </div>
        `;
    });
    // Generate CV
    generateBtn.addEventListener('click', generateCV);
    function generateCV() {
        // Collect Data
        const name = document.getElementById('nameF').value || 'John Doe';
        const email = document.getElementById('emailF').value || 'johndoe@example.com';
        const phone = document.getElementById('phoneF').value || '+1 234 567 890';
        const address = document.getElementById('addressF').value || '123 Tech Avenue, Silicon Valley';
        const objective = document.getElementById('objectiveF').value || 'A passionate professional looking for new exciting opportunities to grow and deliver excellence.';
        
        const skills = document.getElementById('skillsF').value.split(',').filter(s => s.trim() !== '');
        const languages = document.getElementById('languagesF').value.split(',').filter(s => s.trim() !== '');
        const certs = document.getElementById('certsF').value.split(',').filter(s => s.trim() !== '');
        const hobbies = document.getElementById('hobbiesF').value.split(',').filter(s => s.trim() !== '');
        // Collect Education
        const educations = [];
        document.querySelectorAll('.education-entry').forEach(entry => {
            const degree = entry.querySelector('.edu-degree').value;
            const school = entry.querySelector('.edu-school').value;
            const start = entry.querySelector('.edu-start').value;
            const end = entry.querySelector('.edu-end').value;
            if(degree || school) {
                educations.push({ degree, school, start, end });
            }
        });
        // Collect Experience
        const experiences = [];
        document.querySelectorAll('.experience-entry').forEach(entry => {
            const title = entry.querySelector('.exp-title').value;
            const company = entry.querySelector('.exp-company').value;
            const start = entry.querySelector('.exp-start').value;
            const end = entry.querySelector('.exp-end').value;
            const desc = entry.querySelector('.exp-desc').value;
            if(title || company) {
                experiences.push({ title, company, start, end, desc });
            }
        });
        // Collect Projects
        const projects = [];
        document.querySelectorAll('.project-entry').forEach(entry => {
            const title = entry.querySelector('.proj-title').value;
            const desc = entry.querySelector('.proj-desc').value;
            if(title || desc) {
                projects.push({ title, desc });
            }
        });
        const template = templateSelect.value;
        const cvDoc = document.getElementById('cv-document');
        
        let htmlContext = '';
        const createList = (items, badgeClass = '') => {
            if(items.length === 0) return '';
            if(badgeClass) {
                return items.map(i => `<span class="badge ${badgeClass} m-1">${i.trim()}</span>`).join('');
            }
            return `<ul class="cv-list">` + items.map(i => `<li>${i.trim()}</li>`).join('') + `</ul>`;
        };
        const createEducationHtml = () => {
            if(educations.length === 0) return '';
            return educations.map(e => `
                <div class="cv-item">
                    <h5 class="item-title">${e.degree}</h5>
                    <div class="item-subtitle">${e.school}</div>
                    <div class="item-date">${e.start} ${e.start && e.end ? '-' : ''} ${e.end}</div>
                </div>
            `).join('');
        };
        const createExperienceHtml = () => {
            if(experiences.length === 0) return '';
            return experiences.map(e => `
                <div class="cv-item">
                    <h5 class="item-title">${e.title}</h5>
                    <div class="item-subtitle">${e.company}</div>
                    <div class="item-date">${e.start} ${e.start && e.end ? '-' : ''} ${e.end}</div>
                    <p class="item-desc">${e.desc}</p>
                </div>
            `).join('');
        };
        const createProjectHtml = () => {
            if(projects.length === 0) return '';
            return projects.map(p => `
                <div class="cv-item">
                    <h5 class="item-title">${p.title}</h5>
                    <p class="item-desc">${p.desc}</p>
                </div>
            `).join('');
        };
        const photoHtml = photoDataUrl ? `<div class="cv-photo-container"><img src="${photoDataUrl}" alt="Profile Photo" class="cv-photo"></div>` : `<div class="cv-photo-placeholder"><i class="fas fa-user-tie"></i></div>`;
        htmlContext = `
            <div class="cv-layout ${template}">
                <div class="cv-sidebar">
                    ${photoHtml}
                    
                    ${template === 'template-2' ? `
                    <div class="cv-name-container">
                        <h1 class="cv-name">${name}</h1>
                    </div>
                    ` : ''}
                    <div class="sidebar-section contact-info">
                        <h4 class="section-title">Contact</h4>
                        <div class="contact-item"><i class="fas fa-envelope"></i> <span>${email}</span></div>
                        <div class="contact-item"><i class="fas fa-phone"></i> <span>${phone}</span></div>
                        <div class="contact-item"><i class="fas fa-map-marker-alt"></i> <span>${address}</span></div>
                    </div>
                    
                    ${skills.length > 0 ? `
                        <div class="sidebar-section">
                            <h4 class="section-title">Skills</h4>
                            <div class="skills-container">${createList(skills, 'skill-badge')}</div>
                        </div>
                    ` : ''}
                    ${languages.length > 0 ? `
                        <div class="sidebar-section">
                            <h4 class="section-title">Languages</h4>
                            <div class="skills-container">${createList(languages)}</div>
                        </div>
                    ` : ''}
                    ${hobbies.length > 0 ? `
                        <div class="sidebar-section">
                            <h4 class="section-title">Hobbies</h4>
                            <div class="skills-container">${createList(hobbies)}</div>
                        </div>
                    ` : ''}
                </div>
                
                <div class="cv-main">
                    ${template !== 'template-2' ? `
                    <div class="header-section">
                        <h1 class="cv-name">${name}</h1>
                        <hr class="header-divider">
                    </div>
                    ` : ''}
                    
                    <div class="main-section mb-4">
                        <h3 class="main-title"><i class="fas fa-user-circle"></i> Profile</h3>
                        <p class="objective-text">${objective}</p>
                    </div>
                    ${experiences.length > 0 ? `
                        <div class="main-section mb-4">
                            <h3 class="main-title"><i class="fas fa-briefcase"></i> Experience</h3>
                            ${createExperienceHtml()}
                        </div>
                    ` : ''}
                    ${educations.length > 0 ? `
                        <div class="main-section mb-4">
                            <h3 class="main-title"><i class="fas fa-graduation-cap"></i> Education</h3>
                            ${createEducationHtml()}
                        </div>
                    ` : ''}
                    ${projects.length > 0 ? `
                        <div class="main-section mb-4">
                            <h3 class="main-title"><i class="fas fa-project-diagram"></i> Projects</h3>
                            ${createProjectHtml()}
                        </div>
                    ` : ''}
                    ${certs.length > 0 ? `
                        <div class="main-section mb-4">
                            <h3 class="main-title"><i class="fas fa-certificate"></i> Certifications</h3>
                            <div class="skills-container">${createList(certs, 'skill-badge cert-badge')}</div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        cvDoc.innerHTML = htmlContext;
    }
    // Download PDF
    downloadBtn.addEventListener('click', () => {
        const element = document.getElementById('cv-document');
        if(!element.querySelector('.cv-layout')) {
            alert('Please generate the CV first before downloading!');
            return;
        }
        const opt = {
            margin:       0,
            filename:     'Professional_CV.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
});

