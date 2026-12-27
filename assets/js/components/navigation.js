import { BaseController } from "./base.js?v=6";
import { navigations } from "./constants.js?v=6"


export class NavigationController extends BaseController {

    displayContext() {
        let ul = document.createElement('ul');
        ul.id = 'navigation';
        navigations.forEach(item => {
            let li = document.createElement('li');
            li.id = item;
            li.classList.add('cleardot');
            li.textContent = item === 'projects' ? 'PET PROJECTS' : item.toUpperCase();
            ul.appendChild(li);
        });
        this.displayItemContext(ul);
    }

    displayItemContext(ul) {
        let header = document.getElementById('header');
        header.appendChild(ul);
    }
}