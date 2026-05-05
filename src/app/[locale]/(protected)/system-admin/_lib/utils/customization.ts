import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IGetCustomizationTabsProps} from '@system-admin/_lib/models/customization.interface';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IKbTab, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

export const getJobCustomizationTabs = ({t}: IGetCustomizationTabsProps): IKbTab[] => {
	return [
		{
			value: 'add-job',
			label: t('add_new_job_post'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ADD_JOB
			})
		},
		{
			value: 'suggest-job',
			label: t('suggest_job_post'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.SUGGEST_JOB
			})
		}
	];
};

export const getJobCustomizationDisabledSwitchSchema = ({
	fieldId,
	checked
}: {
	fieldId: string;
	checked: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SWITCH,
		name: `job_customization_disabled_${fieldId}`,
		size: 'xs',
		checked
	};
};
