import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {useInterviewCustomizingFieldsActions} from '@settings/_lib/hooks/interview-settings-customizing-fields/use-interview-customizing-fields-actions';
import {getInputBuilderIcon} from '@settings/_lib/utils/input-builder/input-builder-icons-map';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {TranslationDetails} from '@bloovo/web-core/ui';

export const InterviewSettingsCustomizingFieldsCard = ({
	inputField
}: {
	inputField: IInputBuilderData;
}): React.ReactElement => {
	const t = useTranslations('interview_customizing_fields');
	const tInputBuilder = useTranslations('input_builder');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} =
		useInterviewCustomizingFieldsActions();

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
				type: 'danger',
				closeIcon: true
			}}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={getInputBuilderIcon(inputField.type)}
			requiredPermissions={{
				add: [],
				edit: INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsUpdateCustomizingField()
					.requiredPermissions!,
				deleteRestore:
					INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsDeleteCustomizingField()
						.requiredPermissions!
			}}
		/>
	);
};
