import {IJbImage} from './models/jb-image.interface';
import {Image as MantineImage} from '@mantine/core';
import Image from 'next/image';

const JbImage: React.FC<{schema?: IJbImage}> = ({schema}) => {
	const {
		src,
		height = 60,
		width = 60,
		fit = 'contain',
		loading = 'lazy',
		fill = false,
		priority = false,
		withBorder = false,
		radius,
		alt,
		padding,
		...rest
	} = schema || {};

	return (
		<MantineImage
			className={withBorder ? 'border-solid-light' : ''}
			component={Image}
			p={padding}
			height={height}
			width={width}
			fit={fit}
			priority={priority}
			fill={fill}
			loading={loading}
			radius={radius}
			alt={alt || 'image'}
			src={src}
			{...rest}
		/>
	);
};

export default JbImage;
