'use client';

import React from 'react';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';

const FileReset: React.FC<{schema?: IJbButton; handleReset: () => void}> = ({
	schema,
	handleReset
}) => {
	return schema ? <JbButton schema={schema} onClick={handleReset} /> : null;
};

export default FileReset;
