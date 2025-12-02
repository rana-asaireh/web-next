import {KbButton} from '@bloovo/web-core/ui';
import React from 'react';
import {PreviewContentModal} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal';
import {useTranslations} from 'next-intl';

export const PreviewContentModalWrapper = ({
	previewContent = '',
	previewDocName = '',
	disabled = false,
	openPreviewModalContent,
	closePreviewModalContent,
	isPreviewModalContentOpened
}: {
	previewContent?: string;
	previewDocName?: string;
	disabled?: boolean;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}): React.ReactElement => {
	const t = useTranslations('core');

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
			<PreviewContentModal
				previewContent={previewContent}
				previewDocName={previewDocName}
				closePreviewModalContent={closePreviewModalContent}
				isPreviewModalContentOpened={isPreviewModalContentOpened}
			/>
		</>
	);
};
