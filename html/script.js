document.addEventListener('DOMContentLoaded', function () {
    const jsonFileName = window.location.search ? window.location.search.substring(1) : 'resume.json';
    fetch(jsonFileName)
        .then(response => response.json())
        .then(data => {
            document.title = data.title;
            document.getElementById('resume-title').textContent = data.title;
            if (data.subtitle) {
                document.getElementById('resume-subtitle').textContent = data.subtitle;
            }

            // Summary
            if (data.summary) {
                const summarySection = document.getElementById('summary-section');
                const summaryContent = document.getElementById('summary-content');
                if (data.summary.content) {
                    summaryContent.textContent = data.summary.content;
                } else {
                    summaryContent.style.display = 'none';
                }

                if (data.summary.details && data.summary.details.length > 0) {
                    const ul = document.createElement('ul');
                    data.summary.details.forEach(detail => {
                        const li = document.createElement('li');
                        li.textContent = detail;
                        ul.appendChild(li);
                    });
                    summarySection.appendChild(ul);
                }
            }

            // Basic Info
            const basicInfoLeft = document.getElementById('basic-info-left');
            const basicInfoRight = document.getElementById('basic-info-right');

            data.basicInfo.l.forEach(item => {
                const p = document.createElement('p');
                p.textContent = item;
                basicInfoLeft.appendChild(p);
            });

            data.basicInfo.r.forEach(item => {
                const p = document.createElement('p');
                p.textContent = item;
                basicInfoRight.appendChild(p);
            });

            // Section Titles
            document.getElementById('professional-career-title').textContent = data.sectionTitles.professionalCareer;
            document.getElementById('education-title').textContent = data.sectionTitles.education;
            document.getElementById('language-title').textContent = data.sectionTitles.language;

            // Skills
            const skillsSection = document.getElementById('skills-section');
            if (data.skills && data.skills.length > 0) {
                document.getElementById('skills-title').textContent = data.sectionTitles.skills;
                const skillsContent = document.getElementById('skills-content');
                data.skills.forEach(skill => {
                    const li = document.createElement('li');
                    li.textContent = skill.content;
                    li.style.fontSize = skill.fontSize;
                    skillsContent.appendChild(li);
                });
            } else {
                skillsSection.style.display = 'none';
            }

            // Professional Career
            const professionalCareerContent = document.getElementById('professional-career-content');
            const careerItemTemplate = document.getElementById('career-item-template');

            const interpolateLinks = (text, websites) => {
                if (!websites || !websites.length) {
                    return text.replace(/\[\d+\]/g, '');
                }
                return text.replace(/\[(\d+)\]/g, (match, indexStr) => {
                    const index = parseInt(indexStr, 10);
                    if (websites[index]) {
                        return `<a href="${websites[index]}" target="_blank" class="company-website"><sup>[*]</sup></a>`;
                    }
                    return match; // Keep placeholder if no website found
                });
            };

            data.professionalCareer.forEach(item => {
                const careerItem = careerItemTemplate.content.cloneNode(true);
                const article = careerItem.querySelector('.career-item');

                article.querySelector('.career-role').textContent = item.role;
                article.querySelector('.career-date').textContent = item.date;

                const companyNameHtml = interpolateLinks(item.company, item.websites);
                article.querySelector('.company-name').innerHTML = companyNameHtml;
                article.querySelector('.company-location').textContent = item.location;

                if (item.summary) {
                    const summaryDiv = document.createElement('div');
                    summaryDiv.className = 'summary';
                    summaryDiv.innerHTML = interpolateLinks(item.summary, item.websites);
                    article.appendChild(summaryDiv);
                }

                if (item.projects && item.projects.length) {
                    const detailsDiv = document.createElement('div');
                    detailsDiv.className = 'details';
                    const projectsUl = document.createElement('ul');

                    item.projects.forEach(project => {
                        const projectLi = document.createElement('li');

                        if (project.summary) {
                            const summarySpan = document.createElement('span');
                            summarySpan.className = 'project-summary';
                            summarySpan.innerHTML = interpolateLinks(project.summary, item.websites);
                            projectLi.appendChild(summarySpan);
                        }

                        if (project.details && project.details.length) {
                            const detailsUl = document.createElement('ul');
                            project.details.forEach(detailText => {
                                const detailLi = document.createElement('li');
                                detailLi.innerHTML = interpolateLinks(detailText, item.websites);
                                detailsUl.appendChild(detailLi);
                            });
                            projectLi.appendChild(detailsUl);
                        }
                        projectsUl.appendChild(projectLi);
                    });
                    detailsDiv.appendChild(projectsUl);
                    article.appendChild(detailsDiv);
                }
                professionalCareerContent.appendChild(careerItem);
            });

            // Education
            const educationContent = document.getElementById('education-content');
            const educationItemTemplate = document.getElementById('education-item-template');

            data.education.forEach(item => {
                const educationItem = educationItemTemplate.content.cloneNode(true);

                let schoolNameHtml = item.school;
                if (item.website && schoolNameHtml.includes('[*]')) {
                    schoolNameHtml = schoolNameHtml.replace(
                        '[*]',
                        `<a href="${item.website}" target="_blank" class="company-website"><sup>[*]</sup></a>`
                    );
                } else {
                    schoolNameHtml = schoolNameHtml.replace('[*]', ''); // Remove placeholder if no website
                }
                educationItem.querySelector('.education-school').innerHTML = schoolNameHtml;

                educationItem.querySelector('.education-date').textContent = item.date;
                educationItem.querySelector('.education-location').textContent = item.location;
                educationItem.querySelector('.education-major').textContent = item.major;
                educationContent.appendChild(educationItem);
            });

            // Language
            const languageContent = document.getElementById('language-content');
            data.languages.forEach(lang => {
                const li = document.createElement('li');
                li.textContent = lang;
                languageContent.appendChild(li);
            });
        });
});
