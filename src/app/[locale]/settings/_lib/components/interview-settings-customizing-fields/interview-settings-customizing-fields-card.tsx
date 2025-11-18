import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useTranslations} from 'next-intl';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {useInterviewCustomizingFieldsActions} from '@settings/_lib/hooks/interview-extra-fields/use-interview-customizing-fields-actions';
import {getInputBuilderIcon} from '@settings/_lib/utils/input-builder/input-builder-icons-map';

export const InterviewSettingsCustomizingFieldsCard = ({
	extraField
}: {
	extraField: IInputBuilderData;
}): React.ReactElement => {
	const t = useTranslations('interview_customizing_fields');
	const tInputBuilder = useTranslations('input_builder');
	const {onClickDeleteButton, onClickEditButton} =
		useInterviewCustomizingFieldsActions();

	return (
		<KbListSecondaryCard
			t={t}
			title={extraField.label}
			subTitle={tInputBuilder(`input_type_key`, {
				type: tInputBuilder(extraField.type)
			})}
			item={{
				...extraField,
				_id: extraField._id!,
				name: extraField.label,
				translations: {},
				canDeleted: !extraField.deleted,
				canRestore: !!extraField.deleted
			}}
			key={extraField._id}
			allowedUserTypes={[]}
			actionsModalSchema={{
				type: 'danger',
				closeIcon: true
			}}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={getInputBuilderIcon(extraField.type)}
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
