import secondKodifyInitial from '@assets/images/aboutUs/secondKodifyInitial.webp';
import firstKodifyInitial from '@assets/images/aboutUs/firstKodifyInitial.webp';
import heroDesktopImage from '@assets/images/aboutUs/HeroDesktop.webp';
import heroMobileImage from '@assets/images/aboutUs/HeroMobile.webp';
import orangePoints from '@assets/images/aboutUs/orangePoints.webp';
import whitePoints from '@assets/images/aboutUs/whitePoints.webp';
import missionImage from '@assets/images/aboutUs/mission.webp';
import secondAvatar from '@assets/images/aboutUs/avatar2.webp';
import newspaper from '@assets/images/aboutUs/newspaper.webp';
import firstAvatar from '@assets/images/aboutUs/avatar1.webp';
import thirdAvatar from '@assets/images/aboutUs/avatar3.webp';
import visionImage from '@assets/images/aboutUs/vision.webp';
import trendUp from '@assets/images/aboutUs/trend-up.webp';

export const aboutUsMock = {
    hero: {
        title: 'Sobre Nosotros',
        subTitle: `Lorem ipsum dolor sit amet consectetur. Eget lacus interdum sed commodo vel aliquet pellentesque nullam. Blandit arcu feugiat fringilla ut mattis nunc. Bibendum integer amet nisi arcu quis. A neque eget dictumst purus sociis ornare.`,
        heroImage: {
            desktop: {
                image: heroDesktopImage,
                alt: 'heroImage'
            },
            mobile: {
                image: heroMobileImage,
                alt: 'heroImage'
            }
        },
        whitePoints: {
            src: whitePoints,
            alt: 'whitePoints'
        },
        orangePoints: {
            src: orangePoints,
            alt: 'orangePoints' 
        },
    },

    missionAndVision: {
        mission: {
            title: 'Misión',
            subTitle: `Lorem ipsum dolor sit amet consectetur. 
            Eget lacus interdum sed commodo vel aliquet pellentesque nullam. 
            Blandit arcu feugiat fringilla ut mattis nunc. Bibendum integer amet nisi arcu quis.
            `,
            image: {
                src: missionImage,
                alt: 'missionImage'
            },
            iconImage: {
                src: newspaper,
                alt: 'newspaper'
            },
        },
        vision: {
            title: 'Visión',
            subTitle: `Lorem ipsum dolor sit amet consectetur. Eget lacus interdum sed commodo vel aliquet pellentesque nullam. Blandit arcu feugiat fringilla ut mattis nunc. Bibendum integer amet nisi arcu quis.`,
            image: {
                src: visionImage,
                alt: 'visionImage'
            },
            iconImage: {
                src: trendUp,
                alt: 'trendUp'
            },
        }
    },

    teammates: {
        title: 'Conoce a nuestro <br class="hidden lg:block" /> equipo',
        members: [
            {
                fullName: 'Samuel Barberena',
                position: 'Founder & CTO',
                degree: 'Fronted Developer',
                contact: [
                    {
                        icon: 'linkedin',
                        link: 'https://www.linkedin.com/in/samuel-barberena/',
                        text: 'samuel-barberena'
                    },
                    {
                        icon: 'github',
                        link: 'https://github.com/samuelbarberana',
                        text: '@SamBarFu'
                    },
                    {
                        icon: 'envelope-fill',
                        link: 'something@here.com',
                        text: '',
                    },
                ],
                avatar: {
                    src: firstAvatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: firstKodifyInitial,
                    alt: 'Kodify Initial'
                }
            },
            {
                fullName: 'Hamilton Garcia',
                position: 'Founder & CEO',
                degree: 'App Developer',
                contact: [
                    {
                        icon: 'linkedin',
                        link: 'https://www.linkedin.com/in/hamiltong98/',
                        text: 'hamiltong98'
                    },
                    {
                        icon: 'github',
                        link: 'https://github.com/HamiltonG98',
                        text: '@HamiltonG98'
                    },
                    {
                        icon: 'envelope-fill',
                        text: '',
                        link: 'something@here.com',
                    },
                ],
                avatar: {
                    src: secondAvatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: secondKodifyInitial,
                    alt: 'Kodify Initial'
                }
            },
            {
                fullName: 'Edwin Narváez',
                position: 'Founder & COO',
                degree: 'Backend Developer',
                contact: [
                    {
                        icon: 'linkedin',
                        link: 'https://www.linkedin.com/in/edwin-vega-9b9a07266/',
                        text: 'edwin-vega'
                    },
                    {
                        icon: 'github',
                        link: 'https://github.com/ShewinVega',
                        text: '@Shewin',
                    },
                    {
                        icon: 'envelope-fill',
                        link: 'something@here.com',
                        text: '',
                    },
                ],
                avatar: {
                    src: thirdAvatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: firstKodifyInitial,
                    alt: 'Kodify Initial'
                }
            },
        ],
    },

}