import { BaseController } from "./components/base.js?v=6";
import { FLAG_OFF, FLAG_ON } from "./components/constants.js?v=6"

export class CodeController extends BaseController {

    openT = "Pet Projects";
    
    codeItems = [
        {
            'name': 'Black Cat Pixel Cursor',
            'description': 'A 4-legged chibi black cat cursor extension with click combos, continuous scroll roll, curious hover (?), fish toss, 8 autonomous idle actions, realistic purr & meow audio, and 3 hidden Easter eggs.',
            'tech': ['Chrome MV3', 'JavaScript', 'Canvas', 'Web Audio'],
            'link': 'https://chromewebstore.google.com/detail/piioickagfcacjnjkkpkokmjghnedpff',
            'img': './assets/resource/image/web/black-cat-cursor.png',
            'status': FLAG_ON,
            'statusLabel': 'Published',
            'actionLabel': 'Chrome Web Store',
            'year': 2026,
        },
        {
            'name': 'MeowExten',
            'description': 'A virtual browser pet extension that adds an animated cat wandering across web pages with cursor chasing, petting purrs, sleeping, and quick toolbar toggle.',
            'tech': ['Chrome MV3', 'JavaScript', 'CSS3'],
            'link': 'https://chromewebstore.google.com/detail/oifafpafcoeceafkidomlcjdohekffcc',
            'img': './assets/resource/image/web/meow-exten.png',
            'status': FLAG_ON,
            'statusLabel': 'Published',
            'actionLabel': 'Chrome Web Store',
            'year': 2026,
        },
        {
            'name': 'DOTS',
            'description': 'An interactive visual logic puzzle game built using React and canvas element.',
            'tech': ['ReactJS', 'Canvas', 'CSS3'],
            'link': 'https://dots-react.vercel.app/',
            'img': './assets/resource/image/web/dots.png',
            'imgFit': 'contain',
            'status': FLAG_ON,
            'year': 2025,
        },
        {
            'name': 'BLOG',
            'description': 'A content management system and blog platform featuring user comments, admin dashboard, and search.',
            'tech': ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
            'link': '#',
            'year': 2022,
        },
        {
            'name': 'WORKPLACE',
            'description': 'A workspace planning and mock dashboard utility representing employee schedules and task allocation.',
            'tech': ['HTML', 'CSS', 'JS'],
            'link': 'https://nicejjss.github.io/workspace/',
            'img': './assets/resource/image/web/workplace.png',
            'status': FLAG_ON,
            'year': 2021,
        },
        {
            'name': 'MusicApp',
            'description': 'A responsive audio player application loaded with playlist management and custom audio visualizer features.',
            'tech': ['HTML', 'CSS', 'JS'],
            'link': 'https://nicejjss.github.io/music-App/',
            'img': './assets/resource/image/web/musicapp.png',
            'status': FLAG_ON,
            'year': 2021,
        },
    ];

    displayRight() {
        let rightPanel = document.getElementById('right-side');
        rightPanel.classList.add('full-width');
        this.displayAnimation(rightPanel, 'fromBottomToTop', 0.6, 'cubic-bezier(0.16, 1, 0.3, 1)', 0);

        // Header Title
        let headerDiv = document.createElement('div');
        headerDiv.className = 'projects-header';
        
        let title = document.createElement('h2');
        title.className = 'section-title';
        title.innerText = 'Pet Projects';
        
        let subtitle = document.createElement('p');
        subtitle.className = 'section-subtitle';
        subtitle.innerText = 'A curated collection of side projects built for fun, experimentation, and learning.';
        
        headerDiv.appendChild(title);
        headerDiv.appendChild(subtitle);
        rightPanel.appendChild(headerDiv);

        let listWeb = document.createElement('div');
        listWeb.id = 'list-web';
        listWeb.className = 'projects-grid';

        this.displayItemWeb(listWeb);
        super.displayRight(listWeb);
    }

    displayItemWeb(gridContainer) {
        this.codeItems.forEach((project, index) => {
            let card = document.createElement('div');
            card.className = 'project-card bordered';
            
            // Project Image / Mockup
            let imgContainer = document.createElement('div');
            imgContainer.className = 'project-img-container';
            
            let img = document.createElement('img');
            img.alt = project.name;
            img.className = 'project-img' + (project.imgFit === 'contain' ? ' contain' : '');
            if (project.img) {
                img.src = project.img;
            } else {
                img.src = './assets/resource/image/web/maintain.png';
            }
            imgContainer.appendChild(img);
            
            // Project Meta / Info
            let infoDiv = document.createElement('div');
            infoDiv.className = 'project-info';
            
            // Header: Name & Year
            let titleRow = document.createElement('div');
            titleRow.className = 'project-title-row';
            
            let nameLink = document.createElement('a');
            nameLink.className = 'project-name';
            nameLink.href = project.link;
            nameLink.target = project.link === '#' ? '_self' : '_blank';
            nameLink.innerText = project.name;
            
            let year = document.createElement('span');
            year.className = 'project-year';
            year.innerText = project.year;
            
            titleRow.appendChild(nameLink);
            titleRow.appendChild(year);
            infoDiv.appendChild(titleRow);
            
            // Description
            let desc = document.createElement('p');
            desc.className = 'project-desc';
            desc.innerText = project.description || 'No description available.';
            infoDiv.appendChild(desc);
            
            // Tech stack pills
            let techDiv = document.createElement('div');
            techDiv.className = 'project-techs';
            project.tech.forEach(t => {
                let techTag = document.createElement('span');
                techTag.className = 'project-tech-tag';
                techTag.innerText = t;
                techDiv.appendChild(techTag);
            });
            infoDiv.appendChild(techDiv);
            
            // Status and Link footer
            let footer = document.createElement('div');
            footer.className = 'project-footer';
            
            let statusSpan = document.createElement('span');
            statusSpan.className = 'project-status ' + (project.status ? 'status-active' : 'status-maintain');
            
            let dot = document.createElement('span');
            dot.className = 'status-dot';
            
            let text = document.createTextNode(project.statusLabel || (project.status ? 'Active' : 'Archived'));
            statusSpan.appendChild(dot);
            statusSpan.appendChild(text);
            
            let actionLink = document.createElement('a');
            actionLink.className = 'project-action-link';
            actionLink.href = project.link;
            actionLink.target = project.link === '#' ? '_self' : '_blank';
            if (project.link !== '#') {
                actionLink.rel = 'noopener noreferrer';
            }
            const label = project.actionLabel || (project.link === '#' ? 'Unavailable' : 'Launch Site');
            actionLink.innerHTML = project.link === '#' ? label : `${label} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>`;
            if (project.link === '#') {
                actionLink.classList.add('disabled');
                actionLink.onclick = (e) => e.preventDefault();
            }
            
            footer.appendChild(statusSpan);
            footer.appendChild(actionLink);
            infoDiv.appendChild(footer);
            
            card.appendChild(imgContainer);
            card.appendChild(infoDiv);
            
            this.displayAnimation(card, 'scaleDown', 0.5, 'cubic-bezier(0.16, 1, 0.3, 1)', index * 0.1);
            gridContainer.appendChild(card);
        });
    }
}

