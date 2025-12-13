import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IGenericFormulaInputProps} from '@settings/_lib/models/hiring-program/hiring-program.interface';

const GenericFormulaInput = ({useHook, ...hookProps}: IGenericFormulaInputProps): React.ReactElement | null => {
	const {show, schema, inputKey} = useHook(hookProps);

	return !show ? null : <KbInputsRenderer key={inputKey} inputSchema={schema} />;
};

export default memo(GenericFormulaInput);
