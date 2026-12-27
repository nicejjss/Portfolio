import { BaseController } from "./components/base.js?v=6";
import { FLAG_OFF } from './components/constants.js?v=6'

export class AboutController extends BaseController {

    bio = "I'm Loc Dao Duc, a Full-Stack Software Engineer with ~3 years of production experience at VTI (since Feb 2024). I build reliable enterprise recruitment and payroll systems with PHP (Laravel), ReactJS, MySQL, and Redis — focusing on RESTful API design, SQL optimization, and async background queues.";
    hobbiesIntro = "Experienced in end-to-end debugging across UI, API, cache, and database layers alongside BA and QA teams in Agile (Scrum). Beyond work, I enjoy shipping Chrome extensions, football, and gaming.";

    skillCategories = [
        { name: 'BACKEND & API', list: ['PHP (Laravel)', 'RESTful APIs', 'Java (Spring Boot - Basic)'] },
        { name: 'FRONTEND', list: ['JavaScript', 'ReactJS', 'TypeScript (Basic)', 'HTML5 / CSS3'] },
        { name: 'DATA & CACHE', list: ['MySQL', 'Redis'] },
        { name: 'DEVOPS & TOOLS', list: ['Docker (Basic)', 'GitLab CI/CD', 'Linux CLI (Basic)', 'Git', 'Postman', 'Scrum'] }
    ];

    certifications = [
        "Claude Certified Architect – Foundations (CCAR-F) — Anthropic (Dec 2026)",
        "TOEIC Listening & Reading – 890/990 (ETS)"
    ];

    contacts = [
        {
            'name': 'Facebook',
            'link': 'https://www.facebook.com/loc.daoduc.3',
            'img': './assets/resource/icon/contacts/facebook.png',
        },
        {
            'name': 'Instagram',
            'link': 'https://www.instagram.com/locdd02/',
            'img': './assets/resource/icon/contacts/instagram.png',
        },
        {
            'name': 'LinkedIn',
            'link': 'https://linkedin.com/in/locdaoduc02',
            'img': './assets/resource/icon/contacts/linkedin.png',
        },
        {
            'name': 'GitHub',
            'link': 'https://github.com/nicejjss',
            'img': './assets/resource/icon/contacts/github.png',
        },
    ];

    displayLeft() {
        let introduce = this.displayIntroduce();
        this.displayLeftDetail(introduce);
        super.displayLeft(introduce);
    }

    displayLeftDetail(element) {
        element.className = 'about-left-card bordered';
        this.displayAnimation(element, 'fromBottomToTop', 0.6, 'cubic-bezier(0.16, 1, 0.3, 1)', 0);

        // Header Title
        let title = document.createElement('h2');
        title.className = 'section-title';
        title.innerText = 'About Me';
        element.appendChild(title);

        // Bio section
        let bioPara = document.createElement('p');
        bioPara.className = 'about-bio';
        bioPara.innerText = this.bio;
        element.appendChild(bioPara);

        let hobbyPara = document.createElement('p');
        hobbyPara.className = 'about-bio';
        hobbyPara.innerText = this.hobbiesIntro;
        element.appendChild(hobbyPara);

        // Skills Group
        let skillsHeading = document.createElement('h3');
        skillsHeading.className = 'sub-section-title';
        skillsHeading.innerText = 'Tech Stack';
        element.appendChild(skillsHeading);

        let skillsContainer = document.createElement('div');
        skillsContainer.className = 'skills-container';

        this.skillCategories.forEach((cat, index) => {
            let catRow = document.createElement('div');
            catRow.className = 'skill-row';
            
            let catName = document.createElement('span');
            catName.className = 'skill-cat-name';
            catName.innerText = cat.name;
            
            let catTags = document.createElement('div');
            catTags.className = 'skill-tags';
            
            cat.list.forEach(skill => {
                let tag = document.createElement('span');
                tag.className = 'skill-tag';
                tag.innerText = skill;
                catTags.appendChild(tag);
            });
            
            catRow.appendChild(catName);
            catRow.appendChild(catTags);
            skillsContainer.appendChild(catRow);
        });

        element.appendChild(skillsContainer);

        // Certifications Group
        let certHeading = document.createElement('h3');
        certHeading.className = 'sub-section-title';
        certHeading.innerText = 'Certifications';
        element.appendChild(certHeading);

        let certList = document.createElement('ul');
        certList.className = 'certifications-list';
        this.certifications.forEach(cert => {
            let li = document.createElement('li');
            li.className = 'cert-item';
            li.innerText = cert;
            certList.appendChild(li);
        });
        element.appendChild(certList);
    }

    displayRight() {
        let contentContainer = document.createElement('div');
        contentContainer.id = 'content-container';

        let contactContainer = document.createElement('div');
        contactContainer.id = 'contact-container';
        this.contactDetail(contactContainer);

        let musicContainer = document.createElement('div');
        musicContainer.id = 'music-container';
        this.musicDetail(musicContainer);

        contentContainer.appendChild(contactContainer);
        contentContainer.appendChild(musicContainer);
        super.displayRight(contentContainer);
    }

    contactDetail(element) {
        let contactText = document.createElement('h2');
        contactText.className = 'section-title';
        contactText.textContent = 'Get In Touch';

        let contactList = document.createElement('ul');
        contactList.id = 'contact-list';
        this.contactListDetail(contactList);

        element.appendChild(contactText);
        element.appendChild(contactList);
    }

    contactListDetail(contactList) {
        this.contacts.forEach((contact, index) => {
            let li = document.createElement('li');
            li.className = 'contact-item relative';
            this.contactItemDetail(li, contact);
            this.displayAnimation(li, 'fromRightToLeft', 0.5, 'cubic-bezier(0.16, 1, 0.3, 1)', index * 0.1);
            contactList.appendChild(li);
        });
    }

    contactItemDetail(li, contact) {
        let a = document.createElement('a');
        a.href = contact.link;
        a.target = '_blank';
        a.className = 'contact-link-pill';
        
        let img = document.createElement('img');
        img.src = contact.img;
        img.alt = contact.name;
        img.className = 'contact-icon';
        
        let span = document.createElement('span');
        span.innerText = contact.name;
        
        a.appendChild(img);
        a.appendChild(span);
        li.appendChild(a);
    }

    musicDetail(musicContainer) {
        let musicText = document.createElement('h3');
        musicText.className = 'sub-section-title';
        musicText.textContent = "What I'm listening to";

        let musicList = document.createElement('iframe');
        musicList.id = 'music-list';
        musicList.className = 'relative bordered';
        musicList.src = 'https://open.spotify.com/embed/playlist/5K4XVUWJlHyo35nJ30qY90?utm_source=generator';
        musicList.setAttribute('frameborder', FLAG_OFF);
        musicList.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture');
        
        this.displayAnimation(musicList, 'fromBottomToTop', 0.8, 'cubic-bezier(0.16, 1, 0.3, 1)', 0.2);

        musicContainer.appendChild(musicText);
        musicContainer.appendChild(musicList);
    }
}

