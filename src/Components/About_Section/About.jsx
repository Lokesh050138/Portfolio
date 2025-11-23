import React from 'react';
import TiltedCard from './TiltedCard';
import { SiReact, SiHtml5, SiJavascript, SiTailwindcss, SiCss3, SiBootstrap, SiGithub } from "react-icons/si";
import LogoLoop from './LogoLoop';


const techLogos = [
    { node: <SiHtml5 />, title: "Html", href: "https://html.org" },
    { node: <SiCss3 />, title: "CSS", href: "https://css.com" },
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiJavascript />, title: "Javascript", href: "https://www.javascriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiBootstrap />, title: "Bootstrap", href: "https://bootstrap.dev" },
    { node: <SiGithub />, title: "Github", href: "https://github.org" },
];


const About = () => {
    return (
        <>
            <section id="about">
                <div className="w-full flex flex-col md:flex-row justify-between items-center px-6 py-12 bg-gray-100 dark:bg-black transition-colors duration-500">

                    {/* Left side: Text content */}
                    <div className="w-full md:w-1/2 px-6 md:px-12 lg:px-16 mb-10 md:mb-0">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                            About Me
                        </h1>
                        <p className="text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6 ">
                            I love turning ideas into interactive digital experiences. For me, web development isn’t just about writing code — it’s about solving problems, creating smooth user journeys, and building something people genuinely enjoy using.
                        </p>
                        <p className="text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
                            I’m always experimenting with new tools, sharpening my skills, and keeping up with the latest trends in web development.
                        </p>
                        <button class="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-blue-600 hover:bg-blue-700 px-6 font-medium text-white transition-all duration-500"><div class="translate-y-0 transition group-hover:-translate-y-[150%] ">Keep in Touch</div><div class="absolute translate-y-[150%] transition group-hover:translate-y-0">Keep in Touch</div></button>
                    </div>

                    {/* Right side: Image */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <TiltedCard
                            imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                            containerHeight="300px"
                            containerWidth="300px"
                            imageHeight="300px"
                            imageWidth="300px"
                            rotateAmplitude={12}
                            scaleOnHover={1.2}
                            showMobileWarning={false}
                            showTooltip={false}
                            displayOverlayContent={true}
                            overlayContent={
                                <p className="tilted-card-demo-text p-5 text-white font-semibold">
                                    Lokesh - ux / ui Developer
                                </p>
                            }
                        />                {/* <img
                    src="https://cdn4.iconfinder.com/data/icons/people-avatar-filled-outline/64/boy_people._avatar_man_male_teenager_user_-256.png"
                    alt="About Me"
                    className="rounded-2xl shadow-lg object-cover w-full max-w-sm"
                /> */}
                    </div>
                </div>

                {/* Technology Logos Loop */}
                <div className='p-15 relative overflow-hidden dark:bg-black bg-white dark:text-white text-black transition-colors duration-500'>
                    <LogoLoop
                        logos={techLogos}
                        speed={120}
                        direction="left"
                        logoHeight={48}
                        gap={40}
                        pauseOnHover
                        scaleOnHover
                    />
                </div>
            </section>
        </>
    );
}

export default About;
