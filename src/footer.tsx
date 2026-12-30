import { FaTelegram, FaGithub } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';
import webWizard from './assets/webWizard.jpg';

function Footer() {
    return(
        <footer className='bg-[#0f172a] h-40 text-[#0f172a] lg:p-3 md:h-[130px] text-sm flex justify-center items-center'>
            <div className='flex justify-between items-center w-11/12'>
                
                <div className='w-[55%] md:w-2/6 lg:w-2/6 h-full flex justify-center items-center'>
                    <div className='w-2/5 h-1/5 rounded-4xl md:rounded-lg border-2 border-solid border-[#94a3b8] lg:rounded-full lg:w-1/5'>
                        <img src={webWizard} className='w-full h-full rounded-full' alt="icon Web Wizard" />
                    </div>
                    <div className="progh">
                        <p className='text-center font-extrabold text-white'>© 2026 My Weather App</p>
                        <hr className='text-[#94a3b8] m-1.5' />
                        <p className='text-white text-center'>Made with <b className='text-[#f83838]'>love</b> by Web Wizard</p>
                    </div>
                </div>

                <div className='flex justify-between items-center w-[40%] md:w-1/3 lg:w-[15%] text-[45px] md:text-[55px] lg:text-[60px]'>
                    <a href="https://t.me/Nrrrafj" className='aTagFooter'><FaTelegram /></a>
                    <a href="https://github.com/webwizard696" className='aTagFooter'><FaGithub /></a>
                    <a href="mailto:web.wizard.696@gmail.com" className='aTagFooter'><BiLogoGmail /></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;