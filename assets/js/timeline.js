import { BaseController } from "./components/base.js?v=5";

export class TimelineController extends BaseController {

    openT = "Timeline";
    
    timeLineItems = [
        {
            'name': 'VTI',
            'role': 'Full-Stack Developer',
            'description': 'Drive the end-to-end development lifecycle of enterprise web applications, specializing in e-recruitment platforms and internal HR/attendance systems. Architect RESTful APIs using Laravel and build responsive interfaces in ReactJS.',
            'projects': [
                'Direct Entenshoku (Recruitment Web App) — Web platform for managing recruitment pipelines. Tech: Laravel, ReactJS, MySQL, Redis, Elasticsearch.',
                'YST Payroll (Attendance Management System) — Internal HR solution automating salary and shift management. Tech: Laravel, MySQL, Redis.'
            ],
            'img': './assets/resource/image/timeline/vti.jpg',
            'year': "Feb 2024 - Present",
        },
        {
            'name': 'GRADUATION - HOU',
            'role': "Bachelor's Degree in IT",
            'description': 'Hanoi Open University (GPA: 3.0). Focused on software engineering, databases, system design, and web development frameworks.',
            'img': './assets/resource/image/timeline/graduation.jpg',
            'year': "Oct 2020 - Mar 2025",
        },
    ];

    displayRight() {
        let rightPanel = document.getElementById('right-side');
        rightPanel.classList.add('full-width');
        this.displayAnimation(rightPanel, 'fromBottomToTop', 0.6, 'cubic-bezier(0.16, 1, 0.3, 1)', 0);

        // Header Title
        let headerDiv = document.createElement('div');
        headerDiv.className = 'timeline-header';
        
        let title = document.createElement('h2');
        title.className = 'section-title';
        title.innerText = 'Experience & Education';
        
        let subtitle = document.createElement('p');
        subtitle.className = 'section-subtitle';
        subtitle.innerText = 'My professional journey and academic milestones.';
        
        headerDiv.appendChild(title);
        headerDiv.appendChild(subtitle);
        rightPanel.appendChild(headerDiv);

        let timelineContainer = document.createElement('div');
        timelineContainer.id = 'list-timeLine';
        timelineContainer.className = 'timeline-tree';

        this.displayItemtimeLine(timelineContainer);
        super.displayRight(timelineContainer);
    }

    displayItemtimeLine(container) {
        // Vertical central line
        let centerLine = document.createElement('div');
        centerLine.className = 'timeline-center-line';
        container.appendChild(centerLine);

        this.timeLineItems.forEach((item, index) => {
            let itemDiv = document.createElement('div');
            itemDiv.className = 'timeline-item ' + (index % 2 === 0 ? 'left' : 'right');
            
            // Dot marker on the center line
            let marker = document.createElement('div');
            marker.className = 'timeline-marker';
            
            // Content Card
            let card = document.createElement('div');
            card.className = 'timeline-card bordered';
            
            // Logo / Image
            let header = document.createElement('div');
            header.className = 'timeline-card-header';
            
            let img = document.createElement('img');
            img.src = item.img;
            img.alt = item.name;
            img.className = 'timeline-logo bordered';
            
            let titleBox = document.createElement('div');
            titleBox.className = 'timeline-title-box';
            
            let name = document.createElement('h4');
            name.className = 'timeline-name';
            name.innerText = item.name;
            
            let role = document.createElement('p');
            role.className = 'timeline-role';
            role.innerText = item.role;
            
            titleBox.appendChild(name);
            titleBox.appendChild(role);
            header.appendChild(img);
            header.appendChild(titleBox);
            
            let body = document.createElement('div');
            body.className = 'timeline-card-body';
            
            let desc = document.createElement('p');
            desc.className = 'timeline-desc';
            desc.innerText = item.description;
            body.appendChild(desc);

            if (item.projects) {
                let projTitle = document.createElement('p');
                projTitle.className = 'timeline-projects-title';
                projTitle.innerText = 'Key Projects:';
                body.appendChild(projTitle);
                
                let projList = document.createElement('ul');
                projList.className = 'timeline-projects-list';
                item.projects.forEach(p => {
                    let li = document.createElement('li');
                    li.innerText = p;
                    projList.appendChild(li);
                });
                body.appendChild(projList);
            }
            
            let year = document.createElement('span');
            year.className = 'timeline-year';
            year.innerText = item.year;
            body.appendChild(year);
            
            card.appendChild(header);
            card.appendChild(body);
            
            itemDiv.appendChild(marker);
            itemDiv.appendChild(card);
            
            this.displayAnimation(itemDiv, index % 2 === 0 ? 'fromLeftToRight' : 'fromRightToLeft', 0.5, 'cubic-bezier(0.16, 1, 0.3, 1)', index * 0.15);
            container.appendChild(itemDiv);
        });
    }
}


