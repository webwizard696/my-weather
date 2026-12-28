import { FaTelegram, FaGithub } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';
import webWizard from './assets/webWizard.jpg';

function Footer() {
    return(
        <footer className='bg-[#0f172a] text-[#0f172a] p-5 text-sm'>
            <div className='flex justify-between items-center w-4/5 my-0 mx-auto p-1'>
                
                <div className='w-2/6 h-full flex justify-center items-center'>
                    <div className='w-1/5 h-1/5 rounded-full border-3 border-solid border-[#94a3b8]'>
                        <img src={webWizard} className='w-full h-full rounded-full' alt="icon Web Wizard" />
                    </div>
                    <div className="progh">
                        <p className='text-end text-white'>© 2026 My Weather App</p>
                        <hr className='text-[#94a3b8] m-1.5' />
                        <p className='text-end text-white'>Made with <b className='text-[#f83838]'>love</b> by Web Wizard</p>
                    </div>
                </div>

                <div className='flex justify-between items-center w-[18%] text-[40px]'>
                    <a href="https://t.me/Nrrrafj" className='aTagFooter'><FaTelegram /></a>
                    <a href="https://github.com/webwizard696" className='aTagFooter'><FaGithub /></a>
                    <a href="mailto:web.wizard.696@gmail.com" className='aTagFooter'><BiLogoGmail /></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;