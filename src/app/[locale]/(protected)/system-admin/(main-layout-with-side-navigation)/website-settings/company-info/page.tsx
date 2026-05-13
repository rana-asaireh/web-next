'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Grid, Group, Stack} from '@mantine/core';
import {useCompanyInfoForm} from '@system-admin/_lib/hooks/website-settings/use-company-info-form';

const CompanyInfoPage = (): ReactNode => {
	const t = useTranslations('website_settings');
	const {methods, inputSchema, loading, error, handleUpdateCompanyInfo} = useCompanyInfoForm();

	return (
		<Stack>
			<KbBackWithTitle title={t('company_info')} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleUpdateCompanyInfo, handleFormErrors)}>
						<Grid>
							{inputSchema.map((item) => (
								<Grid.Col key={item.name} span={{base: 12, sm: 6}}>
									<KbInputsRenderer inputSchema={item} />
								</Grid.Col>
							))}
						</Grid>
						{error?.message && <KbBlockquoteMessage>{error.message}</KbBlockquoteMessage>}
						<Group justify="flex-end" mt="lg">
							<KbButton
								schema={{
									label: t('update'),
									type: 'submit',
									fullWidth: false,
									loading
								}}
							/>
						</Group>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default CompanyInfoPage;
