import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {IOrgStructureFormData} from '@settings/_lib/models/org-structure/org-structure.interface';
import {FieldArrayWithId} from 'react-hook-form';
import {KbWorkflowStepper} from '@bloovo/web-core/ui';

const OrgStructureStepper = ({
	fields,
	levels
}: {
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	levels: IOrgStructureFormData['levels'];
}): ReactNode => {
	const t = useTranslations('org_structure_settings');

	const stepperSteps = fields.map((field, index) => ({
		_id: field.id || index.toString(),
		value: index.toString(),
		label: t('level'),
		subLabel: levels?.[index]?.name || ''
	}));

	if (stepperSteps.length === 0) return null;

	return <KbWorkflowStepper stepsList={stepperSteps} disabled={true} textSchema={{w: '100%', maw: 110}} />;
};

export default OrgStructureStepper;
