import React, {ReactElement} from 'react';
import {Box, Divider, Grid, GridCol, Text} from '@mantine/core';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import SocialMediaForm from '@users/_lib/components/employer/edit-profile/social-media-form/social-media-form';
import {IEmployerMainEditInputsProfileFormProps} from '@users/_lib/models/employer-main-edit-inputs-profile-form.interface';

function EmployerMainEditInputsProfileForm({
	sections,
	socialMediaSchema,
	onFileUploadStart,
	onFileUploadEnd,
	onFileDeleted
}: IEmployerMainEditInputsProfileFormProps): ReactElement {
	return (
		<Grid px="0" my="lg">
			{sections.map(({title, fields}, index) => (
				<Box key={index} w="100%">
					<GridCol>
						<Text fw="bold" mb="lg" px="md">
							{title}
						</Text>
						<Grid px="md" my="lg">
							{fields.map((inputSchema) => (
								<GridCol
									span={inputSchema.columnsSpan}
									key={inputSchema.name}
								>
									<JbInputsRenderer
										inputSchema={inputSchema}
										onFileUploadStart={onFileUploadStart}
										onFileUploadEnd={onFileUploadEnd}
										onFileDeleted={onFileDeleted}
									/>
								</GridCol>
							))}
						</Grid>
						<Divider />
					</GridCol>
					{index === 2 && socialMediaSchema && (
						<GridCol>
							<SocialMediaForm
								socialMediaSchema={socialMediaSchema}
							/>
							<Divider />
						</GridCol>
					)}
				</Box>
			))}
			<Divider />
		</Grid>
	);
}

export default EmployerMainEditInputsProfileForm;
