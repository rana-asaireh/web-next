import React, {ReactNode} from 'react';
import {Box, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {KbButton} from '@bloovo/web-core/ui';

export const PreviewContentModal = ({
	previewTitle,
	previewContent = '',
	previewDocName = '',
	disabled
}: {
	previewTitle: string;
	previewContent?: string;
	previewDocName?: string;
	disabled: boolean;
}): ReactNode => {
	const t = useTranslations('offer_letter');
	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(false);

	return (
		<>
			<KbButton
				schema={{
					label: t('preview'),
					fullWidth: false,
					disabled,
					variant: 'light'
				}}
				onClick={openPreviewModalContent}
			/>
			<KbModal
				modalSchema={{
					title: previewTitle,
					closeIcon: true,
					type: 'info',
					size: 'xl',
					closeLabel: t('close')
				}}
				onCloseModal={closePreviewModalContent}
				opened={isPreviewModalContentOpened}
				setOpened={closePreviewModalContent}
				allowedUserTypes={[]}
			>
				<Box bd={'1px solid misc.8'} bdrs={'md'} p={'md'}>
					<Box h={'60px'} w={'140px'}>
						<KbLogo />
					</Box>
					<Text ta="center" size="md" fz={'md'} c="black" fw={500}>
						{previewDocName}
					</Text>
					<Box dangerouslySetInnerHTML={{__html: previewContent}}></Box>
				</Box>
			</KbModal>
		</>
	);
};
