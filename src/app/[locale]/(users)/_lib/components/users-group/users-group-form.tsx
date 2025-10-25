import {useLocale, useTranslations} from 'next-intl';
import {FieldValues, FormProvider, UseFormReturn} from 'react-hook-form';
import {getUsersGroupInputSchema} from '@users/_lib/utils/users-group/users-group';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Grid, GridCol} from '@mantine/core';
import {ReactNode} from 'react';

export const UserGroupForm = ({
	methods
}: {
	methods: UseFormReturn<FieldValues>;
}): ReactNode => {
	const t = useTranslations('settings');
	const locale = useLocale();
	const userGroupsSchema = getUsersGroupInputSchema({
		t,
		locale
	});

	return (
		<FormProvider {...methods}>
			<Grid gutter="sm" w="100%">
				{userGroupsSchema?.map((schema) => (
					<GridCol key={schema.name}>
						<KbInputsRenderer inputSchema={schema} />
					</GridCol>
				))}
			</Grid>
		</FormProvider>
	);
};
