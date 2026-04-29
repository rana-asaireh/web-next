import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IGenericFormulaInputProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useHiringProgramJobSeekerFieldsList} from '@settings/_lib/hooks/hiring-program/use-hiring-program-job-seeker-fields-list';

const GenericFormulaInput = ({
	useHook,
	onInputChange,
	...hookProps
}: IGenericFormulaInputProps): React.ReactElement | null => {
	const {jobseekerFields} = useHiringProgramJobSeekerFieldsList();
	const {show, schema, inputKey} = useHook({...hookProps, jobseekerFields});

	return !show ? null : <KbInputsRenderer key={inputKey} inputSchema={schema} onInputChange={onInputChange} />;
};

export default memo(GenericFormulaInput);
