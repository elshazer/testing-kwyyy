import type { ImageInterface } from "../common";

export interface ContentInterface {
    title: string;
    subTitle: string;
    image: ImageInterface;
    iconImage: ImageInterface;
}

export interface TeamMemberInterface {
    fullName: string;
    position: string;
    degree: string;
    contact: {
        icon: string;
        link: string;
        text: string;
    }[];
    avatar: ImageInterface;
    logo: ImageInterface;
}
