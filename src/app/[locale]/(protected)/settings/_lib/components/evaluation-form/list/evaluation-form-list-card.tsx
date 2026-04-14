import React from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IEvaluationForm} from '@settings/_lib/models/evaluation-form.interface';
import {useEvaluationFormListActions} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-actions';
import {IconListDetails} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';

export const EvaluationFormListCard = ({evaluationForm}: {evaluationForm: IEvaluationForm}): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const locale = useLocale();
	const {onClickDeleteButton, onClickEditButton} = useEvaluationFormListActions();
	const {name = '', created_at = '', deleted} = evaluationForm;

	return (
		<KbListSecondaryCard
			t={t}
			title={name}
			subTitle={`${t('created_on')}: ${formatDate({dateString: created_at, locale})}`}
			item={{
				...evaluationForm,
				canDeleted: !deleted,
				canRestore: !!deleted
			}}
			onClickDeleteButton={onClickDeleteButton}
			onClickEditButton={onClickEditButton}
			icon={<IconListDetails stroke={1.5} size={20} />}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_EVALUATION_FORM_PERMISSIONS.canUpdateEvaluationFormList().requiredPermissions!,
				deleteRestore: SETTINGS_EVALUATION_FORM_PERMISSIONS.canDeleteEvaluationFormList().requiredPermissions!
			}}
		/>
	);
};
