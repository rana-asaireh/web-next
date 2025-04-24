import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {Grid, Skeleton} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {formatFormDefaultValues} from '@core/utils/other/form';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {handleFormErrors} from '@core/error/error';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@core/models/core.type';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';
import {UserType} from '@users/_lib/models/user.type';

const EmployerRegistration = ({
	inputsSchema,
	submitButtonSchema,
	backButtonSchema,
	activeStep,
	userData,
	shouldShowBackButton,
	showRegistrationForm,
	nextButtonClicked,
	backButtonClicked,
	onFileUploadStart,
	onFileUploadEnd
}: {
	inputsSchema: InputSchema[];
	submitButtonSchema: IJbButton;
	backButtonSchema: IJbButton;
	shouldShowBackButton: boolean;
	activeStep: number;
	userData?: IEmployer;
	showRegistrationForm: boolean;
	nextButtonClicked: ({
		data
	}: {
		data: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}) => void;
	backButtonClicked: () => void;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
}): ReactNode => {
	const locale = useLocale().toUpperCase() as LANGUAGES;
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: inputsSchema
			})
		)
	});

	useEffect(() => {
		if (userData) {
			const parsedFormData = formatFormDefaultValues({
				inputSchemas: inputsSchema,
				formData: userData,
				locale,
				lookupType: LOOKUP_TYPES.EMPLOYER as UserType
			});

			methods.reset(parsedFormData);
		}
	}, [userData]);

	const steps = [
		'generalInformation',
		'contactInformation',
		'visualInformation'
	];
	const onSubmit = (fieldData: FieldValues): void => {
		nextButtonClicked({
			data: {
				step: `${activeStep + 1}`,
				[steps[activeStep]]: {...fieldData}
			}
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid pt="xl" gutter="lg">
					{inputsSchema.map((schema) => {
						return (
							<Grid.Col
								span={schema.columnsSpan}
								key={schema.name}
							>
								{!showRegistrationForm && (
									<>
										<Skeleton
											width={150}
											height={20}
											mb="xs"
										></Skeleton>
										<Skeleton
											height={40}
											width={400}
										></Skeleton>
									</>
								)}
								{showRegistrationForm && (
									<JbInputsRenderer
										inputSchema={schema}
										onFileUploadStart={onFileUploadStart}
										onFileUploadEnd={onFileUploadEnd}
									></JbInputsRenderer>
								)}
							</Grid.Col>
						);
					})}
				</Grid>
				<Grid justify="center" align="center" pt="xl">
					{shouldShowBackButton && (
						<Grid.Col span={2}>
							<JbButton
								schema={backButtonSchema}
								onClick={backButtonClicked}
							></JbButton>
						</Grid.Col>
					)}
					<Grid.Col span={2}>
						<JbButton schema={submitButtonSchema}></JbButton>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default EmployerRegistration;
