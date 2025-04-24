import {Blockquote, Box, Stack} from '@mantine/core';
import {IconInfoCircle} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {isClient} from '@/core/utils/general';

const JbError = ({
	children,
	hideTryAgainButton
}: {
	children: React.ReactNode;
	hideTryAgainButton?: boolean;
}): React.ReactNode => {
	const t = useTranslations('core');
	const handleTryAgain = () => {
		if (isClient) {
			window.location.reload();
		}
	};

	return (
		<Blockquote
			color={LAYOUT_COLORS.DANGER_COLOR}
			iconSize={35}
			icon={<IconInfoCircle />}
			mt="xl"
		>
			<Stack gap="lg">
				{children}

				{!hideTryAgainButton && (
					<Box>
						<JbButton
							schema={{
								label: t('try_again'),
								fullWidth: false,
								size: 'sm'
							}}
							onClick={handleTryAgain}
						/>
					</Box>
				)}
			</Stack>
		</Blockquote>
	);
};

export default JbError;
