import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useTranslations} from 'next-intl';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {useJobPostExtraFieldsActions} from '@settings/_lib/hooks/job-post-extra-fields/use-job-post-extra-fields-actions';
import {getInputBuilderIcon} from '@settings/_lib/utils/input-builder/input-builder-icons-map';

export const JobPostExtraFieldsCard = ({
	extraField
}: {
	extraField: IInputBuilderData;
}): React.ReactElement => {
	const t = useTranslations('job_post_extra_fields');
	const tInputBuilder = useTranslations('input_builder');
	const {onClickDeleteButton, onClickEditButton} =
		useJobPostExtraFieldsActions();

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
				edit: JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsUpdate()
					.requiredPermissions!,
				deleteRestore:
					JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsDelete()
						.requiredPermissions!
			}}
		/>
	);
};
