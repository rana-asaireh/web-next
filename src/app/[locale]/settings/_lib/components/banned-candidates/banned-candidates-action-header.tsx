import React from 'react';
import {Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';

export const BannedCandidatesActionHeader = ({
	onClickAddButton
}: {
	onClickAddButton: () => void;
}): React.ReactElement => {
	const t = useTranslations('banned_candidate');
	const {isMediumScreen} = useScreen();

	return (
		<Box w={{base: '100%', md: 'auto'}}>
			<KbButton
				schema={{
					label: t('add_new'),
					leftSection: (
						<IconCirclePlusFilled size={16} stroke={1.5} />
					),
					size: 'lg',
					fullWidth: !!isMediumScreen
				}}
				onClick={onClickAddButton}
			/>
		</Box>
	);
};
