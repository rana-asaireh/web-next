import Image from 'next/image';
import {IJbLogo} from './models/jb-logo.interface';
import logo from '@public/images/logos/jobbit-logo.webp';
import {useRouter} from 'next/navigation';
import {useLocale} from 'next-intl';

const JbLogo: React.FC<{schema?: IJbLogo}> = ({schema}) => {
	const router = useRouter();
	const locale = useLocale();
	const {
		height = 38,
		width = 109,
		fit = 'contain',
		loading = 'lazy',
		fill = false,
		priority = false,
		className = '',
		...rest
	} = schema || {};

	return (
		<Image
			height={height}
			width={width}
			className={`${className} image-fit-${fit}`}
			priority={priority}
			fill={fill}
			loading={loading}
			alt="jobbit-logo"
			src={logo}
			onClick={(e) => {
				e.preventDefault();
				router.push(`/${locale}`);
			}}
			{...rest}
		/>
	);
};

export default JbLogo;
