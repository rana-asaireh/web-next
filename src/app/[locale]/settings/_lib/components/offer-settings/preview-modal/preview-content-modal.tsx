import React, {ReactNode, useEffect} from 'react';
import {Box, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {KbButton} from '@bloovo/web-core/ui';

export const PreviewContent = ({
	previewTitle,
	previewContent = '',
	previewDocName = '',
	disabled,
	withButton,
	modalOpened = false,
	closeModal
}: {
	previewTitle: string;
	previewContent?: string;
	previewDocName?: string;
	disabled?: boolean;
	withButton?: boolean;
	modalOpened?: boolean;
	closeModal?: () => void;
}): ReactNode => {
	const t = useTranslations('offer_letter');
	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(modalOpened);

	useEffect(() => {
		if (modalOpened) {
			openPreviewModalContent();
		}
	}, [closeModal, closePreviewModalContent, modalOpened, openPreviewModalContent]);

	return (
		<>
			{withButton && (
				<KbButton
					schema={{
						label: t('preview'),
						fullWidth: false,
						disabled,
						variant: 'light'
					}}
					onClick={openPreviewModalContent}
				/>
			)}
			<KbModal
				modalSchema={{
					title: previewTitle,
					closeIcon: true,
					type: 'info',
					size: 'xl',
					closeLabel: t('close')
				}}
				onCloseModal={() => {
					closePreviewModalContent();
					closeModal?.();
				}}
				opened={isPreviewModalContentOpened}
				setOpened={closePreviewModalContent}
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
