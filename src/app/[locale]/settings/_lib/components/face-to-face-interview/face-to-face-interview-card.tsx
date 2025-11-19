import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '@settings/_lib/permissions/settings.face-to-face-interview.permissions';
import {useFaceToFaceInterviewActions} from '@settings/_lib/hooks/face-to-face-interview/use-face-to-face-interview-actions';
import {getInputBuilderIcon} from '@settings/_lib/utils/input-builder/input-builder-icons-map';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {TranslationDetails} from '@bloovo/web-core/ui';

export const FaceToFaceInterviewCard = ({
	inputField
}: {
	inputField: IInputBuilderData;
}): React.ReactElement => {
	const t = useTranslations('face_to_face_interview');
	const tInputBuilder = useTranslations('input_builder');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} =
		useFaceToFaceInterviewActions();

	const translatedLabel =
		getFieldTranslation({
			field: inputField,
			locale,
			translationKey: 'label' as keyof TranslationDetails
		}) || inputField.label;

	return (
		<KbListSecondaryCard
			t={t}
			title={translatedLabel}
			subTitle={tInputBuilder(`input_type_key`, {
				type: tInputBuilder(inputField.type)
			})}
			item={{
				...inputField,
				_id: inputField._id!,
				name: translatedLabel,
				translations: {},
				canDeleted: !inputField.deleted,
				canRestore: !!inputField.deleted
			}}
			key={inputField._id}
			allowedUserTypes={[]}
			actionsModalSchema={{
				type: 'danger'
			}}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={getInputBuilderIcon(inputField.type)}
			requiredPermissions={{
				add: [],
				edit: INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewUpdate()
					.requiredPermissions!,
				deleteRestore:
					INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewDelete()
						.requiredPermissions!
			}}
		/>
	);
};
