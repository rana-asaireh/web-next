import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {IOrgStructureFormData} from '@settings/_lib/models/org-structure/org-structure.interface';
import {FieldArrayWithId} from 'react-hook-form';
import {KbStepperTabs} from '@core-adapter/_lib/components/kb-stepper-tabs/kb-stepper-tabs';

const OrgStructureStepper = ({
	fields,
	levels,
	activeTab
}: {
	fields: FieldArrayWithId<IOrgStructureFormData, 'levels', 'id'>[];
	levels: IOrgStructureFormData['levels'];
	activeTab: string;
}): ReactNode => {
	const t = useTranslations('org_structure_settings');

	const stepperSteps = fields.map((field, index) => ({
		_id: field.id || index.toString(),
		value: index.toString(),
		label: t('level'),
		subLabel: levels?.[index]?.[activeTab === 'en' ? 'name_en' : 'name_ar'] || ''
	}));

	if (stepperSteps.length === 0) return null;

	return <KbStepperTabs tabsList={stepperSteps} />;
};

export default OrgStructureStepper;
