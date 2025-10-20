import React from 'react';
import {FormProvider} from 'react-hook-form';
import {useWebsiteSocialMedia} from '@settings/_lib/hooks/use-website-social-media';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, GridCol} from '@mantine/core';

const WebsiteSocialMediaForm = (): React.ReactElement => {
	const {methods, inputSchema, onSubmit, isSubmitting} =
		useWebsiteSocialMedia();

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<Grid>
					{inputSchema?.map(
						({component: Component, columnsSpan, ...schema}) => (
							<GridCol key={schema.name} span={12}>
								<GridCol key={schema.name} span={columnsSpan}>
									{Component ? (
										<Component schema={schema}></Component>
									) : (
										<KbInputsRenderer
											inputSchema={schema}
										/>
									)}
								</GridCol>
							</GridCol>
						)
					)}
				</Grid>
				<Flex justify={'end'} mt={'md'}>
					<KbButton
						schema={{
							type: 'submit',
							label: 'Update',
							loading: isSubmitting,
							disabled: isSubmitting,
							size: 'lg',
							fullWidth: false
						}}
					/>
				</Flex>
			</form>
		</FormProvider>
	);
};

export default WebsiteSocialMediaForm;
