import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IAssessment} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {useAssessmentBuilderActions} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-actions';
import {IconFileText} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';

export const AssessmentBuilderCard = ({
	assessment
}: {
	assessment: IAssessment;
}): React.ReactElement => {
	const t = useTranslations('assessment_builder');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} =
		useAssessmentBuilderActions();

	const {name, created_at, deleted, _id} = assessment;

	return (
		<KbListSecondaryCard
			t={t}
			title={name || ''}
			subTitle={`${t('created_on')}: ${formatDate({dateString: created_at || '', locale})}`}
			item={{
				...assessment,
				_id,
				name,
				translations: {},
				canDeleted: !deleted,
				canRestore: !!deleted
			}}
			key={_id}
			allowedUserTypes={[]}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={<IconFileText stroke={1.5} size={20} />}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canUpdateAssessmentBuilder()
					.requiredPermissions!,
				deleteRestore:
					SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canDeleteAssessmentBuilder()
						.requiredPermissions!
			}}
		/>
	);
};
