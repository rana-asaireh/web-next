import {MantineRadius} from '@mantine/core';
import {ImageFit, ImageLoading} from './jb-image.type';
import {StaticImageData} from 'next/image';

export interface IJbImage {
	src?: string | StaticImageData;
	height?: number;
	width?: number;
	fit?: ImageFit;
	loading?: ImageLoading;
	priority?: boolean;
	fill?: boolean;
	withBorder?: boolean;
	padding?: string;
	radius?: MantineRadius;
	alt?: string;
}
