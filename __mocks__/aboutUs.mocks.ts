import secondKodifyInitial from '@assets/images/aboutUs/secondKodifyInitial.webp';
import ourTeamOrangePoints from '@assets/images/aboutUs/team-orange-points.webp';
import firstKodifyInitial from '@assets/images/aboutUs/firstKodifyInitial.webp';
import ourTeamWhitePoints from '@assets/images/aboutUs/team-white-points.webp';
import heroDesktopImage from '@assets/images/aboutUs/HeroDesktop.webp';
import heroMobileImage from '@assets/images/aboutUs/HeroMobile.webp';
import orangePoints from '@assets/images/aboutUs/orangePoints.webp';
import whitePoints from '@assets/images/aboutUs/whitePoints.webp';
import missionImage from '@assets/images/aboutUs/mission.webp';
import newspaper from '@assets/images/aboutUs/newspaper.webp';
import visionImage from '@assets/images/aboutUs/vision.webp';
import profile1 from '@assets/images/aboutUs/hamilton.webp';
import profile5 from '@assets/images/aboutUs/waleska.webp';
import trendUp from '@assets/images/aboutUs/trend-up.webp';
import profile2 from '@assets/images/aboutUs/shewin.webp';
import profile4 from '@assets/images/aboutUs/kevin.webp';
import profile3 from '@assets/images/aboutUs/sami.webp';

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
        coquelicotLogo: {
            src: firstKodifyInitial,
            alt: 'Kodify Initial Logo'
        },
        richBlackLogo: {
            src: secondKodifyInitial,
            alt: 'Kodify Initial Logo'
        },
        orangePoints: {
            src: ourTeamOrangePoints,
            alt: 'Team Orange Points'
        },
        whitePoints: {
            src: ourTeamWhitePoints,
            alt: 'Team White Points'
        },
        members: [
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
                ],
                avatar: {
                    src: profile1,
                    alt: 'Profile Image'
                },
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
                ],
                avatar: {
                    src: profile2,
                    alt: 'Profile Image'
                },
            },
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
                ],
                avatar: {
                    src: profile3,
                    alt: 'Profile Image'
                },
            },
            {
                fullName: 'Kevin Salasblanca',
                position: '',
                degree: 'UI/UX Designer',
                contact: [
                    {
                        icon: 'linkedin',
                        link: 'https://www.linkedin.com/in/samuel-barberena/',
                        text: 'kevin-salasblanca'
                    },
                ],
                avatar: {
                    src: profile4,
                    alt: 'Profile Image'
                },
                logo: {
                    src: firstKodifyInitial,
                    alt: 'Kodify Initial'
                }
            },
            {
                fullName: 'Waleska Mendieta',
                position: '',
                degree: 'Community Manager',
                contact: [
                    {
                        icon: 'linkedin',
                        link: 'https://www.linkedin.com/in/samuel-barberena/',
                        text: 'waleska-mendieta'
                    },
                ],
                avatar: {
                    src: profile5,
                    alt: 'Profile Image'
                },
            },
        ],
    },

}