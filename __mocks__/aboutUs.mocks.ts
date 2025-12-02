import kodifyAboutUs from '@assets/images/aboutUs/about-us-kodify.png';
import heroDesktopImage from '@assets/images/aboutUs/HeroDesktop.webp';
import heroMobileImage from '@assets/images/aboutUs/HeroMobile.webp';
import orangePoints from '@assets/images/aboutUs/orangePoints.webp';
import whitePoints from '@assets/images/aboutUs/whitePoints.webp';
import avatar from '@assets/images/aboutUs/profile-members.png';
import missionImage from '@assets/images/aboutUs/mission.webp';
import visionImage from '@assets/images/aboutUs/vision.webp';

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
        },
        vision: {
            title: 'Visión',
            subTitle: `Lorem ipsum dolor sit amet consectetur. Eget lacus interdum sed commodo vel aliquet pellentesque nullam. Blandit arcu feugiat fringilla ut mattis nunc. Bibendum integer amet nisi arcu quis.`,
            image: {
                src: visionImage,
                alt: 'visionImage'
            }
        }
    },

    teammates: {
        title: 'Conoce a nuestro equipo',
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
                    src: avatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: kodifyAboutUs,
                    alt: 'Kodify Logo'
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
                    src: avatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: kodifyAboutUs,
                    alt: 'Kodify Logo'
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
                    src: avatar,
                    alt: 'Profile Image'
                },
                logo: {
                    src: kodifyAboutUs,
                    alt: 'Kodify Logo'
                }
            },
        ],
    }
}