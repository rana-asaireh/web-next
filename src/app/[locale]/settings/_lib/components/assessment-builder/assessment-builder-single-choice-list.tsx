import React, {memo, ReactNode} from 'react';
import {Stack} from '@mantine/core';
import AssessmentBuilderSingleChoiceItem from './assessment-builder-single-choice-item';
import {IAssessmentBuilderSingleChoiceListProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

const AssessmentBuilderSingleChoiceList = ({
	fields,
	prefixedFieldName,
	remove
}: IAssessmentBuilderSingleChoiceListProps): ReactNode => {
	return (
		<Stack gap="lg">
			{fields.map((field, index) => (
				<AssessmentBuilderSingleChoiceItem
					key={field.id}
					field={field}
					fieldPrefix={`${prefixedFieldName}.${index}`}
					onRemove={() => remove(index)}
					showRemoveButton={fields.length > 1}
					fieldIndex={index}
				/>
			))}
		</Stack>
	);
};

export default memo(AssessmentBuilderSingleChoiceList);
