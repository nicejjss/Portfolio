import { AboutController } from './about.js?v=5';
import { Background } from './components/background.js?v=5';
import { CodeController } from './code.js?v=6';
import { HomeController } from './home.js?v=5';
import { NavigationController } from './components/navigation.js?v=5';
import { TimelineController } from './timeline.js?v=5';

class Index {

    constructor(homeController, codeController, aboutController, timelineController, Background, Navigation) {
        this.homeController = homeController;
        this.codeController = codeController;
        this.aboutController = aboutController;
        this.timelineController = timelineController;
        this.Background = Background;
        this.Navigation = Navigation;
    }

    DisplayNavigation() {
        this.Navigation.displayContext();
    }


    setActiveNav(id) {
        document.querySelectorAll('#navigation li').forEach(li => {
            li.classList.remove('active');
        });
        let activeLi = document.getElementById(id);
        if (activeLi) {
            activeLi.classList.add('active');
        }
    }

    DisplayFunction() {
        document.getElementById('home').onclick = () => {
            let homeContext = document.getElementsByClassName('image-container-home')[0];
            if (!document.body.contains(homeContext)) {
                this.codeController.clearContext();
                this.aboutController.clearContext();
                this.timelineController.clearContext();
                this.homeController.displayContext();
            }
            background.displayBackground(this.homeController);
            this.setActiveNav('home');
        }

        document.getElementById('about').onclick = () => {
            let contenContainer = document.getElementById('content-container');
            if (!document.body.contains(contenContainer)) {
                this.homeController.clearContext();
                this.codeController.clearContext();
                this.timelineController.clearContext();
                this.aboutController.displayContext();
            }
            background.displayBackground(this.aboutController);
            this.setActiveNav('about');
        }

        document.getElementById('projects').onclick = () => {
            let listCode = document.getElementById('list-web');
            if (!document.body.contains(listCode)) {
                this.aboutController.clearContext();
                this.homeController.clearContext();
                this.timelineController.clearContext();
                this.codeController.displayContext();
            }

            background.displayBackground(this.codeController);
            this.setActiveNav('projects');
        }

        document.getElementById('timeline').onclick = () => {
            let listCode = document.getElementById('list-timeline');
            if (!document.body.contains(listCode)) {
                this.aboutController.clearContext();
                this.homeController.clearContext();
                this.codeController.clearContext();
                this.timelineController.displayContext();
            }

            background.displayBackground(this.timelineController);
            this.setActiveNav('timeline');
        }
    }

    displayDefault() {
        this.homeController.displayContext();
        background.displayBackground(this.homeController);
        this.setActiveNav('home');
    }

}


let homeController = new HomeController();
let codeController = new CodeController();
let aboutController = new AboutController();
let timelineController = new TimelineController();
let background = new Background();
let navigation = new NavigationController();

let index = new Index(homeController, codeController, aboutController, timelineController, background, navigation);
index.DisplayNavigation();
index.DisplayFunction();
index.displayDefault();

