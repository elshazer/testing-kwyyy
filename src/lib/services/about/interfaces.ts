export interface ImageInterface {
    src: ImageMetadata;
    alt: string;
}

export interface ContentInterface {
    title: string;
    subTitle: string;
    image: ImageInterface;
    iconImage: ImageInterface;
}
