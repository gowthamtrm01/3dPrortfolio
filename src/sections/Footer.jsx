import React from 'react';
import { socialImgs } from '../constants';

const Footer = () => {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                {/* <div className='flex flex-col justify-center'>
                    <a></a>
                </div> */}
                <div className='socials'>
                    {socialImgs.map((img) => (
                        <a className='icon' target='_blank' href={img.url} key={img.url}>
                            <img src={img.imgPath}/>
                        </a>
                    ))}
                </div>
                <div className='flex flex-col justify-center items-end'>
                    <p className='text-center md:text-edn'>
                       © {new Date().getFullYear()} Gowtham. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;