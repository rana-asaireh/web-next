import React, {ReactNode} from 'react';
import {Box, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {useTranslations} from 'next-intl';

const PreviewContent = ({
	previewContent = '',
	previewDocName = '',
	closePreviewModalContent,
	isPreviewModalContentOpened
}: {
	previewContent?: string;
	previewDocName?: string;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}): ReactNode => {
	const t = useTranslations('core');

	return (
		<KbModal
			modalSchema={{
				title: t('preview'),
				closeIcon: true,
				type: 'info',
				size: 'xl',
				closeLabel: t('close')
			}}
			onCloseModal={closePreviewModalContent}
			opened={isPreviewModalContentOpened}
			setOpened={closePreviewModalContent}
		>
			<Box bd="1px solid misc.8" bdrs="md" p="md">
				<Box h="60px" w="140px">
					<KbLogo />
				</Box>
				<Text ta="center" size="md" fz="md" c="black" fw={500}>
					{previewDocName}
				</Text>
				<Box dangerouslySetInnerHTML={{__html: previewContent}}></Box>
			</Box>
		</KbModal>
	);
};
export default PreviewContent;
