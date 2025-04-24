'use client';

import React from 'react';
import {GridCol, Grid} from '@mantine/core';
import {resetQueryParams} from './hooks/use-update-query-params';
import JbButton from '../jb-button/jb-button';
import {UseFormReturn} from 'react-hook-form';
import {useRouter} from 'next/navigation';
import {ITranslateFunction} from '@/core/models/translation.interface';

const JbPrimaryFilterFooter: React.FC<{
	methods: UseFormReturn;
	t: ITranslateFunction;
}> = ({methods, t}) => {
	const router = useRouter();

	return (
		<Grid p="md">
			<GridCol span={6}>
				<JbButton
					schema={{
						label: t('reset'),
						variant: 'default'
					}}
					onClick={() =>
						resetQueryParams({
							router,
							reset: () => methods.reset()
						})
					}
				/>
			</GridCol>

			<GridCol span={6}>
				<JbButton
					schema={{
						label: t('search'),
						type: 'submit'
					}}
				/>
			</GridCol>
		</Grid>
	);
};

export default JbPrimaryFilterFooter;
