import heroDesktopImage from '@assets/images/aboutUs/HeroDesktop.webp';
import heroMobileImage from '@assets/images/aboutUs/HeroMobile.webp';
import orangePoints from '@assets/images/aboutUs/orangePoints.webp';
import whitePoints from '@assets/images/aboutUs/whitePoints.webp';
import missionImage from '@assets/images/aboutUs/mission.webp';
import newspaper from '@assets/images/aboutUs/newspaper.webp';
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

}