import { BaseController } from "./components/base.js?v=6";
export class HomeController extends BaseController {

    dynamicTexts = [
        'Full-Stack Dev',
        'Laravel & React',
        'Builder',
    ];

    staticText = "I'm";

    countText = 0;

    setI;

    displayRight() {
        let imageContainer = document.createElement('div');
        imageContainer.className = 'image-container-home';

        let image = document.createElement('img');
        image.classList.add('image');
        image.src = './assets/resource/image/anhdung2.jpg';
        image.alt = 'Loc Dao Duc';

        imageContainer.appendChild(image);
        this.displayAnimation(imageContainer, 'fromRightToLeft', 0.5, 'linear',0.5);
        super.displayRight(imageContainer);
    }

    displayLeft() {
        let introduce = this.displayIntroduce();
        this.displayLeftDetail(introduce);
        super.displayLeft(introduce);
    }

    displayLeftDetail(element){
        // Welcome Badge
        let badge = document.createElement('span');
        badge.className = 'welcome-badge';
        badge.innerText = 'LOC DAO DUC · HANOI, VIETNAM';
        element.appendChild(badge);
        this.displayAnimation(badge, 'fromLeftToRight', 0.5, 'ease-out', 0);

        // Static Greeting Container
        let greetBox = document.createElement('div');
        greetBox.className = 'greet-container';
        
        let pstaticText = document.createElement('span');
        pstaticText.id = 'text-static';
        pstaticText.innerText = this.staticText;
        greetBox.appendChild(pstaticText);
        element.appendChild(greetBox);
        
        this.displayAnimation(pstaticText, 'fromLeftToRight', 0.5, 'ease-out', 0.15);
        
        // Dynamic Typewriter
        this.getDynamicElementCircle(greetBox);
        
        // Professional Intro
        let introPara = document.createElement('p');
        introPara.className = 'home-intro';
        introPara.innerText = 'Full-Stack Software Engineer with ~3 years of production experience building enterprise web systems with PHP (Laravel), ReactJS, MySQL, and Redis.';
        element.appendChild(introPara);
        this.displayAnimation(introPara, 'fromLeftToRight', 0.5, 'ease-out', 0.4);
    }

    getDynamicElementCircle(introduce) {
        let divDynamicText = document.createElement('div');
        divDynamicText.id = 'texts-dynamic';
        divDynamicText.classList.add('text');
        introduce.appendChild(divDynamicText);

        let typeWord = () => {
            if (!document.body.contains(divDynamicText)) return;
            if (this.countText === this.dynamicTexts.length) {
                this.countText = 0;
            }
            let word = this.dynamicTexts[this.countText];
            this.countText++;

            let i = 0;
            divDynamicText.textContent = '';

            let typeChar = () => {
                if (!document.body.contains(divDynamicText)) return;
                if (i < word.length) {
                    divDynamicText.textContent += word.charAt(i);
                    i++;
                    this.typeTimeout = setTimeout(typeChar, 150);
                } else {
                    this.typeTimeout = setTimeout(eraseWord, 2000);
                }
            };

            let eraseWord = () => {
                if (!document.body.contains(divDynamicText)) return;
                if (divDynamicText.textContent.length > 0) {
                    divDynamicText.textContent = divDynamicText.textContent.slice(0, -1);
                    this.typeTimeout = setTimeout(eraseWord, 80);
                } else {
                    this.typeTimeout = setTimeout(typeWord, 500);
                }
            };

            typeChar();
        };

        this.typeTimeout = setTimeout(typeWord, 50);
    }

    clearContext() {
        super.clearContext();
        clearTimeout(this.typeTimeout);
    }
}

