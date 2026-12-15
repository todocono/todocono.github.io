function renderProjects(projectsData) {
    const projectsContainer = document.getElementById('projects');
    if (!projectsContainer) return;

    // Clear existing content (optional, if we want to support re-rendering)
    projectsContainer.innerHTML = '';

    projectsData.forEach(project => {
        // 1. Create Grid Item
        const gridItem = document.createElement('div');
        // Add classes: col stuff + mix tags
        // Note: 'mix' class is required by MixItUp
        const tagClasses = project.tags.join(' ');
        gridItem.className = `col-lg-4 col-md-6 col-sm-4 col-xs-6 mix ${tagClasses}`;

        const preview = document.createElement('a');
        preview.className = 'project show-popup';
        preview.href = '#' + project.id;
        preview.setAttribute('aria-label', 'View project: ' + project.title);
        const thumbnail = document.createElement('img');
        thumbnail.src = project.thumbnail;
        thumbnail.alt = '';
        const caption = document.createElement('span');
        caption.className = 'project-caption';
        caption.textContent = project.title.split(' — ')[0];
        preview.append(thumbnail, caption);
        gridItem.appendChild(preview);
        projectsContainer.appendChild(gridItem);

        // 2. Create Popup Content
        // The popup content needs to be in the DOM for the popup plugin to find it by ID
        const popupDiv = document.createElement('div');
        popupDiv.className = 'pop-up-box';
        popupDiv.id = project.id;

        const popupImage = project.image ? `<img alt="${project.title}" src="${project.image}" class="hidden-xs">` : '';
        popupDiv.innerHTML = `
            ${popupImage}
            <div class="popup-content">
                <h3>${project.title}</h3>
                <p>
                    ${project.description}
                </p>
                <div class="project-resources"></div>
            </div>
        `;
        const resources = popupDiv.querySelector('.project-resources');
        const primary = { href: project.link, label: project.linkText || 'Project link' };
        for (const { href, label } of [primary, ...(project.resources || [])]) {
            if (!href || href === '#') continue;
            const link = document.createElement('a');
            link.href = href;
            link.textContent = label;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            resources.appendChild(link);
        }
        projectsContainer.appendChild(popupDiv);
    });
}

// Run render function
if (typeof projects !== 'undefined') {
    renderProjects(projects);
}
