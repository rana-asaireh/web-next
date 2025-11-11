'use client';

import React from 'react';
import dayjs from 'dayjs';
import {useFormContext} from 'react-hook-form';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const AuditLogDateToFilter: React.FC<{schema: InputSchema}> = ({schema}) => {
	const {watch} = useFormContext();
	const dateFrom = watch('date_from');
	const minDate = dateFrom ? dayjs(dateFrom).toDate() : undefined;

	const dateToSchema: InputSchema = {
		...schema,
		minDate
	};

	return <KbInputsRenderer inputSchema={dateToSchema} />;
};

export default AuditLogDateToFilter;
