import React, {ReactNode} from 'react';
import {Box, Text} from '@mantine/core';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {useTranslations} from 'next-intl';

const PreviewModalContentModal = ({
	previewTitle,
	previewContent,
	isPreviewModalContentOpened,
	closePreviewModalContent,
	previewDocName
}: {
	previewTitle: string;
	previewContent: string;
	isPreviewModalContentOpened: boolean;
	closePreviewModalContent: () => void;
	previewDocName: string;
}): ReactNode => {
	const t = useTranslations('offer_letter.routing_docs');

	return (
		<KbModal
			modalSchema={{
				title: previewTitle,
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				size: 'xl',
				footer: () => (
					<KbModalFooter onCloseModal={closePreviewModalContent} />
				),
				closeLabel: t('close')
			}}
			onCloseModal={closePreviewModalContent}
			opened={isPreviewModalContentOpened}
			setOpened={closePreviewModalContent}
			allowedUserTypes={[USER_TYPE.ADMIN]}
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
	);
};

export default PreviewModalContentModal;
