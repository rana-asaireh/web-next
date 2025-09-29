import {useTranslations} from 'next-intl';
import {FieldValues, FormProvider, UseFormReturn} from 'react-hook-form';
import {getUsersGroupInputSchema} from '@users/_lib/utils/users-group';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Grid, GridCol} from '@mantine/core';
import {ReactNode} from 'react';

export const UserGroupForm = ({
	methods
}: {
	methods: UseFormReturn<FieldValues>;
}): ReactNode => {
	const t = useTranslations('settings');
	const schema = getUsersGroupInputSchema({
		t,
		selectedRole: methods.getValues('role')
	});

	return (
		<FormProvider {...methods}>
			<Grid gutter="sm" w="100%">
				{schema?.map(({component: Component, ...schema}) => (
					<GridCol key={schema.name}>
						{Component ? (
							<Component schema={schema} />
						) : (
							<KbInputsRenderer inputSchema={schema} />
						)}
					</GridCol>
				))}
			</Grid>
		</FormProvider>
	);
};
