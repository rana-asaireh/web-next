import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getJobTemplateAdminRoleSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useTranslations} from 'next-intl';
import {ReactNode, useEffect} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';

const JobTemplatesFormAdminRoleItemLevelInputSection = ({
	orgLevel,
	role
}: {
	orgLevel: IOrgLevel;
	role: string;
}): ReactNode => {
	const t = useTranslations('job_templates');
	const {setValue} = useFormContext();
	const levelInputValue = useWatch({name: `org_structure_units.${orgLevel._id}`});
	const shoudDisableLevelInput = !levelInputValue;
	useEffect(() => {
		// if role level input is disabled,
		// we need to remove its value
		if (shoudDisableLevelInput) {
			setValue(`${role}.${orgLevel._id}`, []);
		}
	}, [shoudDisableLevelInput]);

	return (
		<KbInputsRenderer
			inputSchema={{
				...getJobTemplateAdminRoleSchema({t, name: orgLevel._id, label: orgLevel.name, role}),
				disabled: shoudDisableLevelInput
			}}
		/>
	);
};

export default JobTemplatesFormAdminRoleItemLevelInputSection;
