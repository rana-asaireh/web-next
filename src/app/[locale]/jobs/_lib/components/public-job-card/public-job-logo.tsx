import {Box} from '@mantine/core';
import {KbImage} from '@bloovo/web-core/ui';
import {useKbLogo} from '@core-adapter/_lib/components/kb-logo/hooks/use-kb-logo';

const PublicJobLogo = ({
	logoSrc,
	alt,
	isAuthenticated = false
}: {
	logoSrc?: string;
	alt: string;
	isAuthenticated?: boolean;
}): React.ReactNode => {
	const {logoUrl} = useKbLogo({});
	const heightWidth = isAuthenticated ? 80 : 110;

	return (
		<Box h={heightWidth} w={heightWidth}>
			<KbImage
				schema={{
					src: logoSrc ?? logoUrl ?? '',
					alt: alt,
					width: heightWidth,
					height: heightWidth,
					fit: 'contain',
					withBorder: true,
					radius: 'sm'
				}}
			/>
		</Box>
	);
};

export default PublicJobLogo;
