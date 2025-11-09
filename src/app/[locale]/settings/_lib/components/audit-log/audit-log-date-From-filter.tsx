'use client';

import React from 'react';
import dayjs from 'dayjs';
import {useFormContext} from 'react-hook-form';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const AuditLogDateFromFilter: React.FC<{schema: InputSchema}> = ({schema}) => {
	const {watch} = useFormContext();
	const dateFrom = watch('date_to');
	const maxDate = dateFrom ? dayjs(dateFrom).toDate() : new Date();

	const dateFromSchema: InputSchema = {
		...schema,
		maxDate
	};

	return <KbInputsRenderer inputSchema={dateFromSchema} />;
};

export default AuditLogDateFromFilter;
