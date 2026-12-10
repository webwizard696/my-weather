import './footer.css';
import { FaTelegram, FaGithub } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';
import webWizard from './assets/webWizard.jpg';

function Footer() {
    return(
        <footer>
            <div className="footerContent">
                
                <div className="footerLeft">
                    <div className="webWizard">
                        <img src={webWizard} className='iconWebWizard' alt="icon Web Wizard" />
                    </div>
                    <div className="progh">
                        <p>© 2026 My Weather App</p>
                        <hr />
                        <p>Made with <b>love</b> by Web Wizard</p>
                    </div>
                </div>

                <div className="footerRight">
                    <a href="https://t.me/Nrrrafj"><FaTelegram /></a>
                    <a href="https://github.com/webwizard696"><FaGithub /></a>
                    <a href="mailto:web.wizard.696@gmail.com"><BiLogoGmail /></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;