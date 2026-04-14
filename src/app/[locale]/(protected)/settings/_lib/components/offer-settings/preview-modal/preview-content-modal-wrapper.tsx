import {KbButton} from '@bloovo/web-core/ui';
import React from 'react';
import {PreviewContentModal} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';

export const PreviewContentModalWrapper = ({
	disabled = false,
	openPreviewModalContent,
	closePreviewModalContent,
	isPreviewModalContentOpened
}: {
	disabled?: boolean;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}): React.ReactElement => {
	const t = useTranslations('core');
	const {control} = useFormContext();
	const previewContent = useWatch({control, name: 'content'});
	const previewDocName = useWatch({control, name: 'name'});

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
